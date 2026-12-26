import {
  CanvasTexture,
  MeshStandardMaterial,
  RepeatWrapping,
  SRGBColorSpace,
  type MeshStandardMaterialParameters,
} from "three";

const FINISHES = {
  ivory: { color: "#e8e1d3", roughness: 0.4 },
  paper: { color: "#f5f1e8", roughness: 0.85 },
  graphite: { color: "#33373b", roughness: 0.38, metalness: 0.5 },
  steel: { color: "#d8dcdf", roughness: 0.3, metalness: 1 },
  brass: { color: "#d9b06c", roughness: 0.3, metalness: 1 },
  gold: { color: "#e2b972", roughness: 0.13, metalness: 1 },
  walnut: { color: "#ffffff", roughness: 0.5 },
  wine: { color: "#642d34", roughness: 0.8 },
  pine: { color: "#2f5045", roughness: 0.8 },
  slate: { color: "#43566c", roughness: 0.8 },
  ember: { color: "#c4472b", roughness: 0.18, emissive: "#c4472b", emissiveIntensity: 0.25 },
  lamp: { color: "#ffe3b0", roughness: 0.3, emissive: "#ffc56b", emissiveIntensity: 1.6 },
  glass: { color: "#dfeaf0", roughness: 0.04, transparent: true, opacity: 0.3 },
} satisfies Record<string, MeshStandardMaterialParameters>;

const BRUSHED = new Set<Finish>(["steel", "brass", "graphite"]);
const WOVEN = new Set<Finish>(["wine", "pine", "slate"]);

export type Finish = keyof typeof FINISHES;

const GRAIN = { size: 512, lines: 190 };
const finishes = new Map<Finish, MeshStandardMaterial>();

function once<T>(create: () => T) {
  let made: T | undefined;
  return () => (made ??= create());
}

function drawGrain() {
  const canvas = document.createElement("canvas");
  canvas.width = GRAIN.size;
  canvas.height = GRAIN.size;
  const context = canvas.getContext("2d");
  if (context) {
    context.fillStyle = "#6b4630";
    context.fillRect(0, 0, GRAIN.size, GRAIN.size);
    for (let line = 0; line < GRAIN.lines; line += 1) {
      const y = (line / GRAIN.lines) * GRAIN.size;
      const tint = Math.sin(line * 1.7) * 0.5 + Math.sin(line * 0.31) * 0.5;
      context.strokeStyle = tint > 0 ? `rgba(38, 21, 12, ${tint * 0.42})` : `rgba(176, 122, 82, ${-tint * 0.26})`;
      context.lineWidth = 1 + Math.abs(Math.sin(line * 2.9)) * 2.2;
      context.beginPath();
      context.moveTo(0, y);
      for (let x = 0; x <= GRAIN.size; x += 32) {
        context.lineTo(x, y + Math.sin((x / GRAIN.size) * Math.PI * 2 + line * 0.05) * 5);
      }
      context.stroke();
    }
  }
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.wrapS = RepeatWrapping;
  texture.wrapT = RepeatWrapping;
  texture.repeat.set(0.35, 1.4);
  texture.anisotropy = 8;
  return texture;
}

function drawTexture(size: number, paint: (context: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const context = canvas.getContext("2d");
  if (context) paint(context);
  const texture = new CanvasTexture(canvas);
  texture.wrapS = RepeatWrapping;
  texture.wrapT = RepeatWrapping;
  texture.anisotropy = 4;
  return texture;
}

const drawBrushing = once(() =>
  drawTexture(256, (context) => {
    context.fillStyle = "#c4c4c4";
    context.fillRect(0, 0, 256, 256);
    for (let line = 0; line < 900; line += 1) {
      const shade = Math.random() > 0.5 ? 255 : 120;
      context.fillStyle = `rgba(${shade}, ${shade}, ${shade}, ${Math.random() * 0.32})`;
      context.fillRect(Math.random() * 256, Math.random() * 256, 60 + Math.random() * 190, 1);
    }
  }),
);

const drawWeave = once(() =>
  drawTexture(64, (context) => {
    context.fillStyle = "#808080";
    context.fillRect(0, 0, 64, 64);
    for (let x = 0; x < 64; x += 4) {
      for (let y = 0; y < 64; y += 4) {
        const raised = (x + y) % 8 === 0;
        context.fillStyle = raised ? "#c8c8c8" : "#4c4c4c";
        context.fillRect(x, y, 3, 3);
      }
    }
  }),
);

export function finish(name: Finish) {
  const existing = finishes.get(name);
  if (existing) return existing;
  const material = new MeshStandardMaterial(FINISHES[name]);
  if (name === "walnut") material.map = drawGrain();
  if (BRUSHED.has(name)) material.roughnessMap = drawBrushing();
  if (WOVEN.has(name)) {
    material.bumpMap = drawWeave();
    material.bumpMap.repeat.set(7, 7);
    material.bumpScale = 0.6;
  }
  finishes.set(name, material);
  return material;
}
