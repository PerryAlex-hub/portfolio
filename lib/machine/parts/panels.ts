import { Group } from "three";
import { finish, type Finish } from "../core/finish";
import { settle, smooth } from "../core/motion";
import type { Contraption, Station } from "../core/part";
import { block, disc } from "../core/shapes";
import { displayTop } from "./display";

const PANELS: { x: number; height: number; face: Finish }[] = [
  { x: -1.9, height: 1.9, face: "wine" },
  { x: -0.95, height: 1.55, face: "ivory" },
  { x: 0, height: 2, face: "slate" },
  { x: 0.95, height: 1.4, face: "brass" },
  { x: 1.9, height: 1.75, face: "ivory" },
];
const TURN = 4.2;
const PANEL = { width: 0.78, depth: 0.12, turn: 0.55 };

export function createPanels(station: Station): Contraption {
  const { thread, slot, scale } = station;
  const base = displayTop(station);
  const depth = 0.62 * scale;
  const group = new Group();
  const panels = PANELS.map(({ x, height, face }) => {
    const panel = new Group();
    const sheet = block(PANEL.width * scale, height * scale, PANEL.depth * scale, 0.02 * scale, finish(face));
    sheet.position.set(0, (height / 2 + 0.08) * scale, (-PANEL.depth / 2) * scale);
    const foot = disc(0.17 * scale, 0.08 * scale, finish("graphite"), 32);
    foot.rotation.x = -Math.PI / 2;
    panel.add(sheet, foot);
    panel.position.set(slot.x + x * scale, base, depth);
    group.add(panel);
    return { panel, mark: thread.touch(slot.x + x * scale, base + 0.5 * scale) };
  });

  return {
    group,
    update(travel, time) {
      panels.forEach(({ panel, mark }, index) => {
        const turn = Math.max(time - index * 0.32, 0);
        const turns = Math.floor(turn / TURN) + smooth((turn % TURN) / 1.6);
        panel.rotation.y = PANEL.turn + settle(thread.since(mark) / 1.6) * Math.PI + turns * Math.PI + Math.sin(travel * 0.5) * 0.12;
      });
    },
  };
}
