import { CylinderGeometry, Group, SphereGeometry } from "three";
import { finish } from "../core/finish";
import { pulse, repeat, settle } from "../core/motion";
import type { Contraption, Station } from "../core/part";
import { extrude, solid } from "../core/shapes";
import { displayTop } from "./display";

const DIGITS = [
  { text: "1", x: -0.5 },
  { text: "1", x: 0.35 },
  { text: "2", x: 1.2 },
];
const DIGIT = { size: 2.35, height: 1.61, depth: 0.5 };
const LAMP = { x: -1.7, depth: 0.62, cage: 6 };

function createLamp(scale: number) {
  const lamp = new Group();
  const socket = solid(new CylinderGeometry(0.6 * scale, 0.66 * scale, 0.26 * scale, 56), finish("graphite"));
  socket.position.y = 0.13 * scale;
  const glow = finish("ember").clone();
  const glass = solid(new CylinderGeometry(0.42 * scale, 0.42 * scale, 0.72 * scale, 48), glow);
  glass.position.y = 0.62 * scale;
  const crown = solid(new SphereGeometry(0.42 * scale, 48, 20, 0, Math.PI * 2, 0, Math.PI / 2), glow);
  crown.position.y = 0.98 * scale;
  lamp.add(socket, glass, crown);
  for (let bar = 0; bar < LAMP.cage; bar += 1) {
    const angle = (bar / LAMP.cage) * Math.PI * 2 + 0.3;
    const wire = solid(new CylinderGeometry(0.022 * scale, 0.022 * scale, 0.95 * scale, 12), finish("brass"));
    wire.position.set(Math.cos(angle) * 0.52 * scale, 0.72 * scale, Math.sin(angle) * 0.52 * scale);
    lamp.add(wire);
  }
  const collar = solid(new CylinderGeometry(0.55 * scale, 0.55 * scale, 0.05 * scale, 56), finish("brass"));
  collar.position.y = 0.27 * scale;
  lamp.add(collar);
  return { lamp, glow };
}

export function createHotline(station: Station): Contraption {
  const { thread, slot, scale, font } = station;
  const base = displayTop(station);
  const group = new Group();
  const { lamp, glow } = createLamp(scale);
  lamp.position.set(slot.x + LAMP.x * scale, base, LAMP.depth * scale);
  group.add(lamp);

  const alarm = thread.touch(slot.x + LAMP.x * scale, base + 0.5 * scale);
  const digits = DIGITS.map(({ text, x }) => {
    const mesh = solid(
      extrude(font.generateShapes(text, DIGIT.size * scale), DIGIT.depth * scale, 0.025 * scale),
      finish("ivory"),
    );
    mesh.position.set(slot.x + x * scale, base, 0.24 * scale);
    group.add(mesh);
    return { mesh, mark: thread.touch(slot.x + (x + 0.42) * scale, base + 0.5 * scale) };
  });

  return {
    group,
    update(travel, time) {
      const lit = settle(thread.since(alarm) / 1.2);
      glow.emissiveIntensity = 0.1 + lit * (0.7 + Math.sin(travel * 1.4 + time * 3.2) * 0.45);
      digits.forEach(({ mesh, mark }, index) => {
        mesh.position.z = (0.24 + Math.max(pulse(thread.since(mark), 0.8), pulse(repeat(time, 4, index * 0.45), 0.5)) * 0.14) * scale;
      });
    },
  };
}
