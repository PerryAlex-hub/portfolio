import { Path, Shape } from "three";
import { finish, type Finish } from "./finish";
import { disc, extrude, fuse, solid } from "./shapes";

type GearShape = { radius: number; teeth: number; depth: number; finish: Finish; spokes?: number };

const TOOTH = [
  { at: 0, reach: 0.86 },
  { at: 0.28, reach: 0.86 },
  { at: 0.38, reach: 1 },
  { at: 0.62, reach: 1 },
  { at: 0.72, reach: 0.86 },
];

function outline(radius: number, teeth: number) {
  const shape = new Shape();
  for (let tooth = 0; tooth < teeth; tooth += 1) {
    TOOTH.forEach(({ at, reach }, index) => {
      const angle = ((tooth + at) / teeth) * Math.PI * 2;
      const x = Math.cos(angle) * radius * reach;
      const y = Math.sin(angle) * radius * reach;
      if (tooth === 0 && index === 0) shape.moveTo(x, y);
      else shape.lineTo(x, y);
    });
  }
  shape.closePath();
  return shape;
}

function cutWindow(radius: number, spokes: number, index: number) {
  const span = (Math.PI * 2) / spokes;
  const from = index * span + 0.13;
  const to = (index + 1) * span - 0.13;
  const cut = new Path();
  cut.absarc(0, 0, radius * 0.7, from, to, false);
  cut.absarc(0, 0, radius * 0.3, to - 0.12, from + 0.12, true);
  cut.closePath();
  return cut;
}

export function createGear({ radius, teeth, depth, finish: name, spokes = 5 }: GearShape) {
  const shape = outline(radius, teeth);
  shape.holes = Array.from({ length: spokes }, (_, index) => cutWindow(radius, spokes, index));
  const wheel = solid(extrude(shape, depth, radius * 0.018), finish(name));
  const hub = disc(radius * 0.16, depth * 1.5, finish("graphite"), 32);
  const pin = disc(radius * 0.06, depth * 1.8, finish("steel"), 20);
  return fuse(wheel, hub, pin);
}
