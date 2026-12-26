import { Group, TorusGeometry, type Object3D } from "three";
import { finish } from "../core/finish";
import { pulse, repeat, settle } from "../core/motion";
import type { Contraption, Station } from "../core/part";
import { block, disc, fuse, solid } from "../core/shapes";
import { displayTop } from "./display";

const DIAL = { x: 1.4, y: 1.06, radius: 0.94, ticks: 25, sweep: Math.PI * 1.4 };

const HEARTBEAT = [
  [-2.6, 0.9], [-2.25, 0.9], [-2.05, 1.16], [-1.85, 0.9], [-1.62, 0.9], [-1.5, 0.72],
  [-1.24, 2.0], [-0.96, 0.24], [-0.78, 0.9], [-0.5, 0.92], [-0.28, 1.24], [-0.04, 0.9], [0.3, 0.9], [1.4, 0.9], [2.6, 0.9],
];

const HEART = { every: 1.1, second: 0.26 };

function heartbeat(time: number) {
  const moment = repeat(time, HEART.every);
  return pulse(moment, 0.24) + pulse(Math.max(moment - HEART.second, 0), 0.3) * 0.5;
}

function createDial(radius: number) {
  const body: Object3D[] = [];
  const depth = radius * 0.34;
  body.push(disc(radius, depth, finish("graphite"), 72));
  const face = disc(radius * 0.9, 0.012, finish("ivory"), 72);
  face.position.z = depth;
  const rim = solid(new TorusGeometry(radius * 0.96, radius * 0.06, 16, 80), finish("brass"));
  rim.position.z = depth;
  body.push(face, rim);
  for (let tick = 0; tick < DIAL.ticks; tick += 1) {
    const major = tick % 6 === 0;
    const angle = Math.PI / 2 + DIAL.sweep / 2 - (tick / (DIAL.ticks - 1)) * DIAL.sweep;
    const mark = block(radius * (major ? 0.17 : 0.09), radius * (major ? 0.035 : 0.018), 0.012, 0.002, finish("graphite"));
    mark.position.set(Math.cos(angle) * radius * 0.74, Math.sin(angle) * radius * 0.74, depth + 0.012);
    mark.rotation.z = angle;
    body.push(mark);
  }
  const needle = block(radius * 0.035, radius * 0.86, 0.025, 0.008, finish("ember"));
  needle.geometry.translate(0, radius * 0.26, 0);
  needle.position.z = depth + 0.035;
  const cap = disc(radius * 0.09, 0.06, finish("steel"), 32);
  cap.position.z = depth + 0.03;
  const dial = new Group().add(fuse(...body), needle, cap);
  return { dial, needle };
}

export function createGauge(station: Station): Contraption {
  const { thread, slot, scale } = station;
  const base = displayTop(station);
  const at = (x: number, y: number): [number, number] => [slot.x + x * scale, base + y * scale];

  const struck = thread.touch(...at(DIAL.x - DIAL.radius, 0.9));

  const { dial, needle } = createDial(DIAL.radius * scale);
  dial.position.set(slot.x + DIAL.x * scale, base + DIAL.y * scale, 0.12 * scale);
  const stand = block(0.5 * scale, 0.24 * scale, 0.5 * scale, 0.02 * scale, finish("graphite"));
  stand.position.set(slot.x + DIAL.x * scale, base + 0.1 * scale, 0);
  const group = new Group();
  group.add(stand, dial);

  return {
    group,
    path: HEARTBEAT.map(([x, y]) => at(x, y)),
    update(travel, time) {
      const elapsed = thread.since(struck);
      const beat = Math.exp(-0.9 * elapsed) * Math.sin(Math.min(elapsed * 2.4, Math.PI)) * 2;
      needle.rotation.z = 1.5 - settle(elapsed / 1.6) * 1.25 - beat * 0.35 + Math.sin(travel * 1.1) * 0.08 - heartbeat(time) * settle(elapsed) * 0.42;
    },
  };
}
