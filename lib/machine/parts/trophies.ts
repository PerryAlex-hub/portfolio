import { CatmullRomCurve3, CylinderGeometry, Group, LatheGeometry, SplineCurve, TubeGeometry, Vector2, Vector3 } from "three";
import type { Font } from "three/examples/jsm/loaders/FontLoader.js";
import { finish, type Finish } from "../core/finish";
import { wobble } from "../core/motion";
import type { Part } from "../core/part";
import { rowsOf, runAcross } from "../core/route";
import { block, extrude, fuse, solid } from "../core/shapes";
import type { Thread } from "../core/Thread";
import type { Fixture, Slot } from "../core/units";

const CUP = [
  [0.25, 0], [0.24, 0.04], [0.12, 0.09], [0.07, 0.2], [0.1, 0.27], [0.07, 0.34], [0.12, 0.47], [0.36, 0.68], [0.47, 1.0], [0.52, 1.4], [0.55, 1.45], [0.52, 1.46], [0.45, 1.06], [0.3, 0.76], [0.02, 0.66],
];
const HANDLE = [[0.47, 1.24], [0.68, 1.3], [0.76, 1.1], [0.62, 0.86], [0.36, 0.72]];
const PLINTH = { radius: 0.46, height: 0.52 };
const PLATE = { width: 0.44, height: 0.3 };

function createHandle(size: number, side: number, metal: Finish) {
  const curve = new CatmullRomCurve3(HANDLE.map(([x, y]) => new Vector3(side * x * size, y * size, 0)));
  return solid(new TubeGeometry(curve, 48, size * 0.034, 14), finish(metal));
}

function createNumber(font: Font, place: string, size: number) {
  const height = PLATE.height * size * 0.78;
  const geometry = extrude(font.generateShapes(place, height), 0.02 * size, 0.003 * size);
  geometry.computeBoundingBox();
  const { min, max } = geometry.boundingBox!;
  return solid(geometry.translate(-(min.x + max.x) / 2, -(min.y + max.y) / 2, 0), finish("graphite"));
}

function createTrophy(font: Font, place: string, size: number) {
  const metal: Finish = place === "1" ? "gold" : "steel";
  const outline = new SplineCurve(CUP.map(([x, y]) => new Vector2(x * size, y * size))).getPoints(120);
  const cup = solid(new LatheGeometry(outline, 96), finish(metal));
  const upper = fuse(cup, createHandle(size, -1, metal), createHandle(size, 1, metal));
  upper.position.y = PLINTH.height * size;

  const cylinder = (radius: number, height: number, y: number, name: Finish) => {
    const mesh = solid(new CylinderGeometry(radius * size, radius * size, height * size, 56), finish(name));
    mesh.position.y = y * size;
    return mesh;
  };
  const plate = block(PLATE.width * size, PLATE.height * size, 0.05 * size, 0.02 * size, finish(metal));
  plate.position.set(0, PLINTH.height * 0.5 * size, PLINTH.radius * 0.93 * size);
  const number = createNumber(font, place, size);
  number.position.set(0, PLINTH.height * 0.5 * size, (PLINTH.radius * 0.93 + 0.05) * size);
  const base = fuse(
    cylinder(PLINTH.radius, PLINTH.height * 0.86, PLINTH.height * 0.43, "graphite"),
    cylinder(PLINTH.radius * 0.86, PLINTH.height * 0.14, PLINTH.height * 0.93, "graphite"),
    cylinder(PLINTH.radius * 1.08, 0.06, 0.03, "walnut"),
    plate,
    number,
  );
  return { trophy: new Group().add(upper, base), upper };
}

function comeAround(thread: Thread, { x, y, height }: Slot, edge: number) {
  if (Math.abs(thread.x - x) < height) return;
  const side = Math.sign(thread.x);
  const above = y + height * 0.6;
  thread.to(
    [side * edge, above + 0.5],
    [side * edge, above + 0.16],
    [side * (edge - 0.16), above],
    [x + side * 0.3, above],
  );
}

function threadPast(thread: Thread, row: Slot[], edge: number, portrait: boolean) {
  const [{ x, y, height }] = row;
  const level = y - height * 0.37;
  const marks = row.map((slot) => thread.touch(slot.x, level));
  if (portrait) {
    comeAround(thread, row[0], edge);
    thread.to([x, y + height * 0.5], [x, y], [x, y - height * 0.6]);
  } else runAcross(thread, level, edge, row.map((slot) => slot.x));
  return marks;
}

export function createTrophies(thread: Thread, font: Font, slots: Fixture[], edge: number, portrait: boolean): Part {
  const group = new Group();
  const trophies = rowsOf(slots).flatMap((row) => {
    const marks = threadPast(thread, row, edge, portrait);
    return row.map((slot, index) => {
      const size = slot.height / 2.05;
      const { trophy, upper } = createTrophy(font, slot.name, size);
      trophy.position.set(slot.x, slot.y - slot.height / 2, size * 0.55);
      group.add(trophy);
      return { upper, mark: marks[index] };
    });
  });
  if (portrait) {
    const last = slots[slots.length - 1];
    thread.to([last.x + 0.5, last.y - last.height * 0.78], [edge - 0.3, last.y - last.height * 0.82], [edge, last.y - last.height]);
  }

  return {
    group,
    lively: true,
    update(travel, time) {
      trophies.forEach(({ upper, mark }) => {
        upper.rotation.y = travel * 0.16 + Math.sin(time * 0.5) * 0.35 + wobble(thread.since(mark), 9, 2.4) * 0.28;
      });
    },
  };
}
