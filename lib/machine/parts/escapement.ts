import { Group } from "three";
import { finish } from "../core/finish";
import { createGear } from "../core/gear";
import { settle } from "../core/motion";
import type { Contraption, Station } from "../core/part";
import { block } from "../core/shapes";
import { displayTop } from "./display";

const DRIVE = { x: -1.05, y: 1.18, radius: 1.12, teeth: 24 };
const TOOTH = (Math.PI * 2) / DRIVE.teeth;
const PINION = { x: 0.78, radius: 0.76, teeth: 16 };
const LEVER = { x: 1.9, width: 0.16, height: 1.5 };

export function createEscapement(station: Station): Contraption {
  const { thread, slot, scale } = station;
  const base = displayTop(station);
  const group = new Group();
  const drive = createGear({ radius: DRIVE.radius * scale, teeth: DRIVE.teeth, depth: 0.26 * scale, finish: "brass" });
  drive.position.set(slot.x + DRIVE.x * scale, base + DRIVE.y * scale, 0.34 * scale);
  const pinion = createGear({ radius: PINION.radius * scale, teeth: PINION.teeth, depth: 0.26 * scale, finish: "steel", spokes: 4 });
  pinion.position.set(slot.x + PINION.x * scale, base + (PINION.radius + 0.06) * scale, 0.34 * scale);
  const lever = block(LEVER.width * scale, LEVER.height * scale, 0.3 * scale, 0.03 * scale, finish("steel"));
  lever.geometry.translate(0, (LEVER.height / 2) * scale, 0);
  lever.position.set(slot.x + LEVER.x * scale, base, 0.4 * scale);
  group.add(drive, pinion, lever);

  const counted = thread.touch(drive.position.x, base + 0.5 * scale);
  const passed = thread.touch(slot.x + LEVER.x * scale, base + 0.5 * scale);

  return {
    group,
    update(travel, time) {
      const ticks = Math.floor(time);
      const tick = time - ticks;
      const angle = travel * 0.3 + (ticks + settle(tick * 3.2)) * TOOTH + settle(thread.since(counted) / 1.8) * 1.6;
      drive.rotation.z = -angle;
      pinion.rotation.z = (angle * DRIVE.teeth) / PINION.teeth + Math.PI / PINION.teeth;
      const elapsed = thread.since(passed);
      const side = ticks % 2 ? 1 : -1;
      lever.rotation.z = side * (settle(tick * 4) - 0.5) * 0.12 -Math.exp(-2 * elapsed) * Math.sin(elapsed * 6) * 0.16;
    },
  };
}
