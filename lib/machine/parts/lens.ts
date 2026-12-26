import { CylinderGeometry, Group, TorusGeometry } from "three";
import { finish } from "../core/finish";
import { wobble } from "../core/motion";
import type { Contraption, Station } from "../core/part";
import { block, disc, fuse, solid } from "../core/shapes";
import { displayTop } from "./display";

const GLASS = { x: -1.15, y: 1.3, z: 0.6, radius: 0.98 };
const HOOK = { x: 1.45, y: 1.95, z: 0.55 };

function createLoupe(scale: number) {
  const rim = solid(new TorusGeometry(GLASS.radius * scale, 0.09 * scale, 20, 90), finish("brass"));
  const pane = disc(0.94 * scale, 0.04 * scale, finish("glass"), 64);
  pane.castShadow = false;
  const neck = solid(new CylinderGeometry(0.075 * scale, 0.075 * scale, 0.4 * scale, 24), finish("steel"));
  neck.position.set(0.83 * scale, -0.83 * scale, 0);
  neck.rotation.z = Math.PI / 4;
  const handle = solid(new CylinderGeometry(0.12 * scale, 0.15 * scale, 0.95 * scale, 28), finish("walnut"));
  handle.position.set(1.28 * scale, -1.28 * scale, 0);
  handle.rotation.z = Math.PI / 4;
  return new Group().add(fuse(rim, neck, handle), pane);
}

function createKey(scale: number) {
  const steel = finish("steel");
  const bow = solid(new TorusGeometry(0.31 * scale, 0.065 * scale, 16, 48), steel);
  const shaft = block(0.11 * scale, 1.15 * scale, 0.11 * scale, 0.02 * scale, steel);
  shaft.position.set(0, -0.9 * scale, -0.055 * scale);
  const teeth = [-1.12, -1.36].map((y) => {
    const tooth = block(0.27 * scale, 0.1 * scale, 0.1 * scale, 0.01 * scale, steel);
    tooth.position.set(0.15 * scale, y * scale, -0.05 * scale);
    return tooth;
  });
  return fuse(bow, shaft, ...teeth);
}

export function createLens(station: Station): Contraption {
  const { thread, slot, scale } = station;
  const base = displayTop(station);
  const group = new Group();
  const loupe = createLoupe(scale);
  loupe.position.set(slot.x + GLASS.x * scale, base + GLASS.y * scale, GLASS.z * scale);
  const home = loupe.position.x;
  const hook = { x: slot.x + HOOK.x * scale, y: base + HOOK.y * scale, z: HOOK.z * scale };
  const peg = disc(0.055 * scale, hook.z + 0.14 * scale, finish("graphite"), 24);
  peg.position.set(hook.x, hook.y + 0.23 * scale, 0);
  const key = createKey(scale);
  key.position.set(hook.x, hook.y, hook.z);
  group.add(loupe, peg, key);

  const looked = thread.touch(home, base + 0.5 * scale);
  const found = thread.touch(hook.x, base + 0.5 * scale);

  return {
    group,
    update(travel, time) {
      loupe.rotation.z = Math.sin(travel * 0.6 + time * 0.9) * 0.05 + wobble(thread.since(looked), 8, 2.4) * 0.07;
      loupe.position.x = home + Math.sin(travel * 0.45 + time * 0.75) * 0.24 * scale;
      const elapsed = thread.since(found);
      key.rotation.z = Math.exp(-1.1 * elapsed) * Math.sin(elapsed * 6) * 0.4 + Math.sin(time * 1.5) * 0.09;
    },
  };
}
