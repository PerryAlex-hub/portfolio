import { mkdir } from "node:fs/promises";
import sharp from "sharp";

const SIZE = 640;
const OUTPUT = "public/walls";

type Sample = { relief: number; shade: number };
type Surface = (u: number, v: number) => Sample;

function createNoise(seed: number) {
  const hash = (x: number, y: number) => {
    const wave = Math.sin(x * 127.1 + y * 311.7 + seed * 74.7) * 43758.5453;
    return wave - Math.floor(wave);
  };
  const ease = (amount: number) => amount * amount * (3 - 2 * amount);
  return (u: number, v: number, across: number, down = across) => {
    const x = u * across;
    const y = v * down;
    const left = Math.floor(x);
    const top = Math.floor(y);
    const dx = ease(x - left);
    const dy = ease(y - top);
    const at = (column: number, row: number) => hash((left + column) % across, (top + row) % down);
    const upper = at(0, 0) + (at(1, 0) - at(0, 0)) * dx;
    const lower = at(0, 1) + (at(1, 1) - at(0, 1)) * dx;
    return upper + (lower - upper) * dy;
  };
}

const noise = createNoise(3);

function clouds(u: number, v: number) {
  return noise(u, v, 4) * 0.5 + noise(u, v, 9) * 0.3 + noise(u, v, 21) * 0.2;
}

function joint(position: number, count: number, width: number) {
  const distance = Math.abs(((position * count + 0.5) % 1) - 0.5) / count;
  return distance < width ? 1 - distance / width : 0;
}

const surfaces: Record<string, Surface> = {
  stone(u, v) {
    const course = Math.floor(v * 2);
    const seam = Math.max(joint(v, 2, 0.0022), joint((u + course * 0.5) % 1, 1, 0.0022));
    const strata = noise(u, v, 16, 26) * 0.6 + noise(u, v, 60, 80) * 0.4;
    const pits = Math.max(noise(u, v, 70, 110) - 0.86, 0) * 5 * noise(u, v, 6);
    return { relief: strata * 0.07 + clouds(u, v) * 0.3 - pits * 0.3 - seam, shade: 0.9 + strata * 0.035 + clouds(u, v) * 0.09 - pits * 0.03 - seam * 0.13 };
  },
  pine(u, v) {
    const reed = Math.max(1 - Math.abs(((u * 16) % 1) * 2 - 1) ** 3, 0);
    const grain = noise(u, v, 240, 6);
    return { relief: reed * 1.5 + grain * 0.1, shade: 0.87 + reed * 0.07 + grain * 0.05 + clouds(u, v) * 0.06 };
  },
  slate(u, v) {
    const ledge = noise(u, v, 6, 11) * 0.6 + noise(u, v, 14, 30) * 0.3 + noise(u, v, 60, 90) * 0.1;
    const seam = Math.max(joint(v, 2, 0.0022), joint(u, 2, 0.0022));
    return { relief: ledge * 1.5 - seam, shade: 0.88 + ledge * 0.14 - seam * 0.2 };
  },
  wine(u, v) {
    const row = Math.floor(v * 160);
    const thread = Math.sin(u * Math.PI * 2 * 160 + (row % 2) * Math.PI) * Math.sin(v * Math.PI * 2 * 80);
    const slub = noise(u, v, 24, 200);
    return { relief: thread * 0.16 + slub * 0.4, shade: 0.88 + thread * 0.03 + slub * 0.09 + clouds(u, v) * 0.06 };
  },
  graphite(u, v) {
    const trowel = noise(u, v, 5, 8) * 0.5 + noise(u, v, 40, 12) * 0.3 + noise(u, v, 90) * 0.2;
    return { relief: trowel * 1.1, shade: 0.84 + trowel * 0.2 };
  },
};

async function bake(name: string, surface: Surface) {
  const samples = Array.from({ length: SIZE * SIZE }, (_, index) =>
    surface((index % SIZE) / SIZE, Math.floor(index / SIZE) / SIZE),
  );
  const save = (layer: string, level: (sample: Sample) => number) =>
    sharp(Uint8Array.from(samples, (sample) => Math.min(Math.max(level(sample), 0), 1) * 255), {
      raw: { width: SIZE, height: SIZE, channels: 1 },
    })
      .webp({ quality: 74 })
      .toFile(`${OUTPUT}/${name}-${layer}.webp`);
  await Promise.all([
    save("shade", ({ shade }) => shade),
    save("relief", ({ relief }) => 0.5 + relief * 0.25),
  ]);
}

await mkdir(OUTPUT, { recursive: true });
await Promise.all(Object.entries(surfaces).map(([name, surface]) => bake(name, surface)));
