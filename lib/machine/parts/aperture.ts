import { Group, Shape, TorusGeometry } from "three";
import { finish } from "../core/finish";
import { pulse, repeat, wobble } from "../core/motion";
import type { Contraption, Station } from "../core/part";
import { block, disc, extrude, fuse, solid } from "../core/shapes";
import { displayTop } from "./display";

const IRIS = { x: -1.15, y: 1.14, radius: 1.02, blades: 8, open: 1.02, closed: 0.34 };
const BLADE = { size: 0.84, pivot: 0.86 };
const SNAP = 3.2;
const TICKS = 48;
const SLIDES = { x: 1.55, count: 5, width: 1.75, height: 0.12 };

function createBlade(radius: number) {
  const shape = new Shape();
  shape.moveTo(0, 0);
  shape.quadraticCurveTo(-radius * 0.5, radius * 0.02, -radius * 0.98, -radius * 0.22);
  shape.quadraticCurveTo(-radius * 0.62, radius * 0.5, 0, radius * 0.42);
  shape.closePath();
  return solid(extrude(shape, 0.02, 0.004), finish("steel"));
}

export function createAperture(station: Station): Contraption {
  const { thread, slot, scale } = station;
  const base = displayTop(station);
  const radius = IRIS.radius * scale;
  const group = new Group();

  const iris = new Group();
  iris.position.set(slot.x + IRIS.x * scale, base + IRIS.y * scale, 0.12 * scale);
  const back = disc(radius * 0.98, 0.1 * scale, finish("graphite"), 72);
  const glass = disc(radius * 0.52, 0.02 * scale, finish("slate"), 48);
  glass.position.z = 0.1 * scale;
  iris.add(back, glass);
  const blades = Array.from({ length: IRIS.blades }, (_, index) => {
    const angle = (index / IRIS.blades) * Math.PI * 2;
    const blade = createBlade(radius * BLADE.size);
    blade.position.set(Math.cos(angle) * radius * BLADE.pivot, Math.sin(angle) * radius * BLADE.pivot, (0.16 + index * 0.022) * scale);
    iris.add(blade);
    return { blade, angle };
  });
  const barrel = solid(new TorusGeometry(radius, 0.13 * scale, 20, 90), finish("graphite"));
  barrel.position.z = 0.34 * scale;
  const ring = solid(new TorusGeometry(radius * 0.905, 0.03 * scale, 12, 90), finish("brass"));
  ring.position.z = 0.46 * scale;
  const ticks = Array.from({ length: TICKS }, (_, index) => {
    const angle = (index / TICKS) * Math.PI * 2;
    const tick = block(0.07 * scale, 0.016 * scale, 0.02 * scale, 0.004, finish(index % 6 ? "steel" : "brass"));
    tick.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius, 0.465 * scale);
    tick.rotation.z = angle;
    return tick;
  });
  iris.add(fuse(barrel, ring, ...ticks));
  group.add(iris);

  const slides = Array.from({ length: SLIDES.count }, (_, level) => {
    const slide = block(
      SLIDES.width * scale,
      SLIDES.height * 0.72 * scale,
      0.98 * scale,
      0.02 * scale,
      finish(level === SLIDES.count - 1 ? "brass" : "ivory"),
    );
    const home = base + (level + 0.5) * SLIDES.height * scale;
    slide.position.set(slot.x + SLIDES.x * scale, home, 0.1 * scale);
    group.add(slide);
    return { slide, home, level };
  });

  const shot = thread.touch(slot.x + IRIS.x * scale, base + 0.5 * scale);
  const stacked = thread.touch(slot.x + SLIDES.x * scale, base + 0.5 * scale);

  return {
    group,
    update(travel, time) {
      const snap = repeat(time, SNAP);
      const shut = pulse(thread.since(shot), 1.1) + pulse(snap, 0.7) + (0.5 + Math.sin(travel * 0.8) * 0.5) * 0.3;
      const turn = IRIS.open + (IRIS.closed - IRIS.open) * Math.min(shut, 1);
      blades.forEach(({ blade, angle }) => {
        blade.rotation.z = angle - turn;
      });
      slides.forEach(({ slide, home, level }) => {
        slide.position.y = home + Math.max(wobble(thread.since(stacked), 12, 5) + wobble(Math.max(snap - 0.6, 0), 12, 5), 0) * 0.05 * level * scale;
      });
    },
  };
}
