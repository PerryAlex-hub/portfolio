import { CylinderGeometry, Group, SphereGeometry, type Mesh } from "three";
import { finish } from "../core/finish";
import { repeat, smooth, wobble } from "../core/motion";
import type { Contraption, Station } from "../core/part";
import { block, fuse, solid } from "../core/shapes";
import { displayTop } from "./display";

const LINES = 6;
const MIC = { x: -1.55, z: 0.62, height: 2.02 };
const GRILLE = Array.from({ length: 8 }, (_, index) => 1.06 + index * 0.07);
const PAGE = { every: 7.4, typing: 4.4, fresh: 1.5 };
const ROLLER = { x: 1.05, y: 0.42, z: 0.62 };

function createMicrophone(scale: number) {
  const parts: Mesh[] = [];
  const tube = (top: number, bottom: number, height: number, y: number, name: Parameters<typeof finish>[0]) => {
    const mesh = solid(new CylinderGeometry(top * scale, bottom * scale, height * scale, 56), finish(name));
    mesh.position.y = y * scale;
    parts.push(mesh);
  };
  const crown = solid(new SphereGeometry(0.44 * scale, 48, 20, 0, Math.PI * 2, 0, Math.PI / 2), finish("steel"));
  crown.position.y = 1.58 * scale;
  tube(0.5, 0.56, 0.12, 0.06, "graphite");
  tube(0.07, 0.07, 0.4, 0.3, "steel");
  tube(0.4, 0.4, 0.5, 0.72, "graphite");
  tube(0.43, 0.43, 0.07, 0.99, "brass");
  tube(0.42, 0.42, 0.56, 1.3, "graphite");
  GRILLE.forEach((y) => tube(0.445, 0.445, 0.045, y, "steel"));
  return fuse(...parts, crown);
}

export function createTypewriter(station: Station): Contraption {
  const { thread, slot, scale } = station;
  const base = displayTop(station);
  const group = new Group();
  const microphone = createMicrophone(scale);
  microphone.position.set(slot.x + MIC.x * scale, base, MIC.z * scale);

  const carriage = block(2.5 * scale, 0.34 * scale, 1.05 * scale, 0.03 * scale, finish("graphite"));
  carriage.position.set(slot.x + ROLLER.x * scale, base + 0.17 * scale, 0);
  const roller = solid(new CylinderGeometry(0.17 * scale, 0.17 * scale, 2.6 * scale, 40), finish("walnut"));
  roller.rotation.z = Math.PI / 2;
  roller.position.set(slot.x + ROLLER.x * scale, base + ROLLER.y * scale, ROLLER.z * scale);
  const knobs = [-1, 1].map((side) => {
    const knob = solid(new CylinderGeometry(0.21 * scale, 0.21 * scale, 0.12 * scale, 40), finish("brass"));
    knob.rotation.z = Math.PI / 2;
    knob.position.set(slot.x + (ROLLER.x + side * 1.35) * scale, base + ROLLER.y * scale, ROLLER.z * scale);
    return knob;
  });

  const paper = new Group();
  const page = block(1.65 * scale, 1.75 * scale, 0.03, 0.01 * scale, finish("paper"));
  paper.add(page);
  const lines = Array.from({ length: LINES }, (_, index) => {
    const title = index === 0;
    const width = (title ? 0.75 : 1.2) * scale;
    const line = block(width, (title ? 0.1 : 0.045) * scale, 0.012, 0.004, finish("graphite"));
    line.geometry.translate(width / 2, 0, 0);
    line.position.set(-0.6 * scale, (0.62 - index * 0.2) * scale, 0.028);
    paper.add(line);
    return line;
  });
  paper.position.set(slot.x + ROLLER.x * scale, 0, 0.36 * scale);
  group.add(microphone, carriage, roller, ...knobs, paper);

  const spoken = thread.touch(slot.x + MIC.x * scale, base + 0.5 * scale);
  const typed = thread.touch(slot.x + ROLLER.x * scale, base + 0.5 * scale);

  return {
    group,
    update(travel, time) {
      microphone.rotation.y = travel * 0.12 + time * 0.2 + wobble(thread.since(spoken), 9, 3) * 0.2;
      const turn = repeat(thread.since(typed), PAGE.every) / PAGE.typing;
      const written = Math.min(turn, 1) * (1 - smooth((turn - PAGE.fresh) * 6));
      paper.position.y = base + (0.55 + smooth(written * 1.5) * 0.8) * scale;
      roller.rotation.x = smooth(written * 1.5) * 4;
      lines.forEach((line, index) => {
        line.scale.x = Math.max(smooth(written * 7.5 - index), 0.01);
      });
    },
  };
}
