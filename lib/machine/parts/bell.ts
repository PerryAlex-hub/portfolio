import { CylinderGeometry, Group, LatheGeometry, SplineCurve, TorusGeometry, Vector2 } from "three";
import { finish } from "../core/finish";
import type { Part } from "../core/part";
import { loopAt } from "../core/route";
import { ball, block, disc, fuse, solid } from "../core/shapes";
import type { Thread } from "../core/Thread";
import type { Slot } from "../core/units";

const PROFILE = [
  [0.02, 1.0], [0.26, 0.98], [0.44, 0.88], [0.53, 0.7], [0.565, 0.6], [0.59, 0.585], [0.575, 0.565], [0.6, 0.3], [0.64, 0.08], [0.67, 0.06], [0.655, 0.03], [0.74, -0.24], [0.95, -0.54], [1.02, -0.62], [1.03, -0.7], [0.94, -0.72], [0.86, -0.6],
];

function createDome(size: number) {
  const outline = new SplineCurve(PROFILE.map(([x, y]) => new Vector2(x * size, y * size))).getPoints(110).reverse();
  return solid(new LatheGeometry(outline, 88), finish("gold"));
}

export function createBell(thread: Thread, slot: Slot, edge: number): Part {
  const size = Math.min(slot.width, slot.height) * 0.4;
  const depth = size * 1.12;
  const pivot = slot.y + size * 0.95;
  const bell = new Group();
  const dome = createDome(size);
  dome.position.y = -size;
  const clapper = ball(size * 0.2, finish("steel"));
  clapper.position.y = -size * 1.76;
  const ring = solid(new TorusGeometry(size * 0.15, size * 0.05, 14, 32), finish("steel"));
  const hollow = disc(size * 0.87, size * 0.02, finish("graphite"), 56);
  hollow.rotation.x = Math.PI / 2;
  hollow.position.y = -size * 1.58;
  bell.add(dome, hollow, clapper, ring);

  const yoke = block(size * 0.9, size * 0.2, size * 0.26, size * 0.05, finish("walnut"));
  yoke.position.set(0, size * 0.2, -size * 0.13);
  const arm = solid(new CylinderGeometry(size * 0.05, size * 0.05, depth, 20), finish("graphite"));
  arm.rotation.x = Math.PI / 2;
  arm.position.set(0, size * 0.2, -depth / 2);
  const group = new Group();
  group.add(bell, fuse(yoke, arm));
  group.position.set(slot.x, pivot, depth);

  const side = Math.sign(thread.x) || 1;
  const top = slot.y + slot.height / 2;
  const rung = thread.touch(slot.x, pivot + size * 0.35);
  const middle = (slot.x + side * edge) / 2;
  thread.to(
    [side * edge, top + 0.45],
    [side * (edge - 0.3), top + 0.16],
    ...loopAt(middle, top + 0.02, Math.min(size * 0.34, 0.42), -side, thread.depth),
    [slot.x + side * size * 0.6, top + 0.2, depth * 0.7],
    [slot.x, pivot + size * 0.72, depth],
    [slot.x, pivot + size * 0.3, depth],
  );

  return {
    group,
    lively: true,
    update(_travel, time) {
      const elapsed = thread.since(rung);
      const sway = Math.sin(time * 1.9) * 0.035;
      const swing = Math.exp(-1.1 * elapsed) * Math.sin(6.4 * elapsed);
      bell.rotation.z = swing * 0.3 + sway;
      clapper.position.x = -Math.exp(-1.1 * elapsed) * Math.sin(6.4 * elapsed - 0.5) * (elapsed ? 1 : 0) * size * 0.34;
    },
  };
}
