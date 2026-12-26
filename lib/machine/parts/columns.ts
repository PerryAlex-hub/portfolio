import { CylinderGeometry, Group } from "three";
import { finish } from "../core/finish";
import { settle } from "../core/motion";
import type { Contraption, Station } from "../core/part";
import { fuse, solid } from "../core/shapes";
import { displayTop } from "./display";

const COLUMNS = [
  { x: -1.9, height: 1.95 },
  { x: -0.95, height: 1.5 },
  { x: 0, height: 1.12 },
  { x: 0.95, height: 0.8 },
  { x: 1.9, height: 0.52 },
];
const RADIUS = 0.35;

function createColumn(height: number, scale: number, leading: boolean) {
  const column = new Group();
  const shaft = solid(
    new CylinderGeometry(RADIUS * scale, RADIUS * scale, height * scale, 48),
    finish(leading ? "brass" : "steel"),
  );
  const cap = solid(new CylinderGeometry(RADIUS * 0.72 * scale, RADIUS * 0.72 * scale, 0.03 * scale, 40), finish("graphite"));
  cap.position.y = (height / 2 + 0.01) * scale;
  const collar = solid(
    new CylinderGeometry(RADIUS * 1.18 * scale, RADIUS * 1.18 * scale, 0.1 * scale, 48),
    finish("graphite"),
  );
  collar.position.y = 0.05 * scale;
  return { column: column.add(collar), shaft: fuse(shaft, cap) };
}

export function createColumns(station: Station): Contraption {
  const { thread, slot, scale } = station;
  const base = displayTop(station);
  const depth = 0.6 * scale;
  const group = new Group();
  const columns = COLUMNS.map(({ x, height }, index) => {
    const { column, shaft } = createColumn(height, scale, index === 0);
    shaft.position.y = (height / 2) * scale;
    column.add(shaft);
    column.position.set(slot.x + x * scale, base, depth);
    group.add(column);
    return { shaft, home: shaft.position.y, mark: thread.touch(slot.x + x * scale, base + 0.5 * scale) };
  });

  return {
    group,
    update(travel, time) {
      columns.forEach(({ shaft, home, mark }, index) => {
        const breath = (0.5 + Math.sin(travel * 0.7 + time * 1.3 + index * 1.7) * 0.5) * 0.24;
        const risen = 0.3 + settle(thread.since(mark) / 1.4) * (0.7 - breath);
        shaft.scale.y = risen;
        shaft.position.y = home * risen;
      });
    },
  };
}
