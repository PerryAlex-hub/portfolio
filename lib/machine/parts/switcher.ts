import { Group, Vector3 } from "three";
import { finish } from "../core/finish";
import { settle } from "../core/motion";
import type { Contraption, Station } from "../core/part";
import { block, disc, groupOf, wire } from "../core/shapes";
import { createCoin } from "./coin";
import { displayTop } from "./display";

const LANES = ["TypeScript", "OpenAI", "Node.js"] as const;
const CHOICE = 2.4;
const STEPS = 24;
const WIRE = { gap: 0.16, radius: 0.026 };

export function createSwitcher(station: Station): Contraption {
  const { thread, slot, scale } = station;
  const base = displayTop(station);
  const group = new Group();
  const top = base + 2.12 * scale;
  const bottom = base + 0.1 * scale;
  const spread = 1.5 * scale;

  const switched = thread.touch(slot.x, base + 0.5 * scale);

  LANES.forEach((icon, index) => {
    const lane = index - 1;
    const edge = (side: number) =>
      Array.from({ length: STEPS + 1 }, (_, step) => {
        const amount = step / STEPS;
        return new Vector3(
          slot.x + lane * spread * Math.sin(amount * Math.PI) ** 0.7 + side * WIRE.gap * scale,
          top - (top - bottom) * amount,
          0.3 * scale,
        );
      });
    const metal = finish(lane === 0 ? "brass" : "steel");
    group.add(wire(edge(-1), WIRE.radius * scale, metal), wire(edge(1), WIRE.radius * scale, metal));
    const coin = createCoin(icon, 0.42 * scale);
    coin.position.set(slot.x + lane * spread, (top + bottom) / 2, 0.42 * scale);
    group.add(coin);
  });

  const blade = groupOf(
    block(1.3 * scale, 0.1 * scale, 0.12 * scale, 0.02 * scale, finish("brass")),
    disc(0.2 * scale, 0.24 * scale, finish("graphite")),
  );
  blade.position.set(slot.x, top + 0.1 * scale, 0.02);
  group.add(blade);

  return {
    group,
    update(travel, time) {
      blade.rotation.z = -settle(thread.since(switched) / 1.6) * Math.PI * 2 - travel * 0.35 - (Math.floor(time / CHOICE) + settle((time % CHOICE) / 1.1)) * (Math.PI / 3);
    },
  };
}
