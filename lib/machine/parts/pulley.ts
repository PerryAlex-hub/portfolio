import { CylinderGeometry, Group, TorusGeometry } from "three";
import { finish } from "../core/finish";
import type { Part } from "../core/part";
import { disc, fuse, solid } from "../core/shapes";

const HOLES = 5;

export function createPulley(x: number, y: number, radius: number, depth: number): Part {
  const wheel = new Group();
  const flanges = [-1, 1].map((side) => {
    const flange = disc(radius, radius * 0.1, finish("brass"), 48);
    flange.position.z = side * radius * 0.17 - radius * 0.05;
    return flange;
  });
  const core = disc(radius * 0.8, radius * 0.3, finish("graphite"), 40);
  core.position.z = -radius * 0.15;
  const rim = solid(new TorusGeometry(radius * 0.97, radius * 0.045, 10, 48), finish("brass"));
  rim.position.z = radius * 0.22;
  const holes = Array.from({ length: HOLES }, (_, index) => {
    const angle = (index / HOLES) * Math.PI * 2;
    const hole = disc(radius * 0.15, radius * 0.02, finish("graphite"), 20);
    hole.position.set(Math.cos(angle) * radius * 0.56, Math.sin(angle) * radius * 0.56, radius * 0.22);
    return hole;
  });
  const cap = disc(radius * 0.18, radius * 0.16, finish("steel"), 24);
  cap.position.z = radius * 0.2;
  wheel.add(fuse(core, ...flanges, rim, ...holes, cap));
  wheel.position.z = depth;

  const axle = solid(new CylinderGeometry(radius * 0.12, radius * 0.12, depth, 16), finish("graphite"));
  axle.rotation.x = Math.PI / 2;
  axle.position.z = depth / 2;
  const group = new Group();
  group.add(wheel, axle);
  group.position.set(x, y, 0);

  return {
    group,
    update(travel) {
      wheel.rotation.z = travel * 0.9;
    },
  };
}
