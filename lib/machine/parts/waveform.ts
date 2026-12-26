import { Group, InstancedMesh, Matrix4 } from "three";
import { finish, type Finish } from "../core/finish";
import { smooth } from "../core/motion";
import type { Contraption, Station } from "../core/part";
import { roundedShape, extrude } from "../core/shapes";
import { displayTop } from "./display";

const BARS = { count: 31, spread: 4.4, width: 0.075, depth: 0.5, tallest: 1.6 };
const MIDDLE = 0.92;

function loudness(position: number, flow: number) {
  const envelope = Math.sin(position * Math.PI) ** 0.8;
  const voice =
    Math.sin(position * 11 + flow * 0.9) * 0.5 +
    Math.sin(position * 23 - flow * 1.3) * 0.3 +
    Math.sin(position * 5 + flow * 0.5) * 0.2;
  return 0.1 + envelope * (0.3 + Math.abs(voice) * 0.7);
}

export function createWaveform(station: Station): Contraption {
  const { thread, slot, scale } = station;
  const middle = displayTop(station) + MIDDLE * scale;
  const shape = roundedShape(BARS.width * scale, BARS.tallest * scale, 0.03 * scale);
  const geometry = extrude(shape, BARS.depth * scale, 0.012 * scale);
  const bars = Array.from({ length: BARS.count }, (_, index) => {
    const position = index / (BARS.count - 1);
    const x = slot.x + (position - 0.5) * BARS.spread * scale;
    const metal: Finish = index % 7 === 3 ? "brass" : "steel";
    return { x, position, metal, mark: thread.touch(x, middle) };
  });
  const sets = (["steel", "brass"] as const).map((metal) => {
    const members = bars.filter((bar) => bar.metal === metal);
    const mesh = new InstancedMesh(geometry, finish(metal), members.length);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.frustumCulled = false;
    return { members, mesh };
  });
  const matrix = new Matrix4();
  const group = new Group();
  group.add(...sets.map(({ mesh }) => mesh));

  return {
    group,
    path: [
      [slot.x - 2.6 * scale, middle, 0.3 * scale],
      [slot.x, middle, 0.3 * scale],
      [slot.x + 2.6 * scale, middle, 0.3 * scale],
    ],
    update(travel, time) {
      sets.forEach(({ members, mesh }) => {
        members.forEach(({ x, position, mark }, index) => {
          const voice = 0.08 + (loudness(position, travel + time * 2.6) - 0.08) * smooth(thread.since(mark) / 0.7);
          matrix.makeScale(1, voice, 1).setPosition(x, middle, 0.06 * scale);
          mesh.setMatrixAt(index, matrix);
        });
        mesh.instanceMatrix.needsUpdate = true;
      });
    },
  };
}
