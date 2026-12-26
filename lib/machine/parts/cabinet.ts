import { Group } from "three";
import { finish, type Finish } from "../core/finish";
import { settle } from "../core/motion";
import type { Contraption, Station } from "../core/part";
import { block, disc, fuse } from "../core/shapes";
import { displayTop } from "./display";

const CABINET = { columns: 4, rows: 3, width: 4.5, height: 1.95, depth: 0.62, gap: 0.05 };
const OPEN: Record<number, number> = { 1: 0.5, 6: 0.36, 11: 0.44 };

function createDrawer(width: number, height: number, scale: number, front: Finish) {
  const face = block(width, height, 0.09 * scale, 0.025 * scale, finish(front));
  const tray = block(width * 0.9, height * 0.72, 0.5 * scale, 0.01 * scale, finish("graphite"));
  tray.position.z = -0.5 * scale;
  const cards = block(width * 0.8, height * 0.8, 0.42 * scale, 0.01 * scale, finish("paper"));
  cards.position.set(0, height * 0.08, -0.46 * scale);
  const plate = block(width * 0.42, height * 0.24, 0.02 * scale, 0.01 * scale, finish("brass"));
  plate.position.set(0, height * 0.16, 0.09 * scale);
  const label = block(width * 0.36, height * 0.16, 0.01 * scale, 0.004 * scale, finish("paper"));
  label.position.set(0, height * 0.16, 0.112 * scale);
  const knob = disc(0.05 * scale, 0.09 * scale, finish("brass"), 24);
  knob.position.set(0, -height * 0.2, 0.09 * scale);
  return fuse(face, tray, cards, plate, label, knob);
}

export function createCabinet(station: Station): Contraption {
  const { thread, slot, scale } = station;
  const base = displayTop(station);
  const { columns, rows, gap } = CABINET;
  const width = CABINET.width * scale;
  const height = CABINET.height * scale;
  const depth = CABINET.depth * scale;
  const cell = { width: width / columns, height: height / rows };

  const body = block(width + 0.12 * scale, height + 0.1 * scale, depth, 0.03 * scale, finish("walnut"));
  body.position.set(slot.x, base + height / 2 + 0.05 * scale, 0);
  const group = new Group().add(body);

  const drawers = Array.from({ length: columns * rows }, (_, index) => {
    const column = index % columns;
    const row = Math.floor(index / columns);
    const front: Finish = index in OPEN ? "ivory" : "pine";
    const drawer = createDrawer(cell.width - gap * scale, cell.height - gap * scale, scale, front);
    const x = slot.x + (column - (columns - 1) / 2) * cell.width;
    drawer.position.set(x, base + 0.05 * scale + (rows - row - 0.5) * cell.height, depth - 0.02 * scale);
    group.add(drawer);
    return { drawer, home: drawer.position.z, reach: (OPEN[index] ?? 0) * scale, mark: thread.touch(x, base + 0.5 * scale) };
  });

  return {
    group,
    update(travel, time) {
      drawers.forEach(({ drawer, home, reach, mark }, index) => {
        const ease = 0.62 + Math.sin(travel * 0.7 + time * 0.9 + index) * 0.38;
        drawer.position.z = home + settle(thread.since(mark) / 1.5) * reach * ease;
      });
    },
  };
}
