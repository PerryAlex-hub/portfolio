import { Group, TorusGeometry } from "three";
import { finish } from "../core/finish";
import { pulse, repeat } from "../core/motion";
import type { Contraption, Station } from "../core/part";
import { block, solid } from "../core/shapes";
import { displayTop } from "./display";

const RINGS = { count: 7, from: -1.75, to: 1.75, radius: 0.56 };
const HEIGHT = 1.08;
const TILT = Math.PI / 2 - 0.42;

export function createRings(station: Station): Contraption {
  const { thread, slot, scale } = station;
  const base = displayTop(station);
  const group = new Group();
  const depth = 0.68 * scale;
  const at = (x: number, y: number): [number, number, number] => [slot.x + x * scale, base + y * scale, depth];

  const rings = Array.from({ length: RINGS.count }, (_, index) => {
    const amount = index / (RINGS.count - 1);
    const x = RINGS.from + (RINGS.to - RINGS.from) * amount;
    const ring = solid(
      new TorusGeometry(RINGS.radius * scale, 0.055 * scale, 18, 72),
      finish(index % 3 === 0 ? "brass" : "steel"),
    );
    ring.position.set(...at(x, HEIGHT));
    const post = block(0.07 * scale, (HEIGHT - RINGS.radius) * scale, 0.07 * scale, 0.01 * scale, finish("graphite"));
    post.position.set(slot.x + x * scale, base + ((HEIGHT - RINGS.radius) / 2) * scale, depth - 0.035 * scale);
    group.add(ring, post);
    return { ring, mark: thread.touch(slot.x + x * scale, base + HEIGHT * scale) };
  });

  return {
    group,
    path: [at(-2.6, HEIGHT), at(-1, HEIGHT), at(1, HEIGHT), at(2.6, HEIGHT)],
    update(travel, time) {
      rings.forEach(({ ring, mark }, index) => {
        ring.scale.setScalar(1 + Math.max(pulse(thread.since(mark), 0.8), pulse(repeat(time, 2.6, index * 0.16), 0.7)) * 0.12);
        ring.rotation.y = TILT + Math.sin(travel * 0.6 + time * 0.8 + index * 0.35) * 0.16;
      });
    },
  };
}
