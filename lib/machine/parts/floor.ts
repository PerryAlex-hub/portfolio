import { Group, TorusGeometry } from "three";
import { finish } from "../core/finish";
import type { Part } from "../core/part";
import { block, disc, fuse, solid } from "../core/shapes";
import type { Thread } from "../core/Thread";

const BEAM = { height: 0.15, depth: 0.9, overhang: 6 };

export function createFloor(thread: Thread, y: number, x: number, pageWidth: number, scale: number): Part {
  const beam = block(pageWidth + BEAM.overhang, BEAM.height * scale, BEAM.depth * scale, 0.02, finish("walnut"));
  beam.position.y = y;
  const inlay = block(pageWidth + BEAM.overhang, 0.018 * scale, 0.01, 0.002, finish("brass"));
  inlay.position.set(0, y - BEAM.height * 0.22 * scale, BEAM.depth * scale);

  const collars = [1, -1].flatMap((side) => {
    const collar = disc(thread.radius * 3.4, 0.05 * scale, finish("brass"), 36);
    const lip = solid(new TorusGeometry(thread.radius * 2.6, thread.radius * 0.8, 12, 36), finish("brass"));
    const level = y + side * (BEAM.height / 2) * scale;
    collar.rotation.x = -Math.PI / 2;
    collar.position.set(x, level - 0.025 * scale, thread.depth);
    lip.rotation.x = Math.PI / 2;
    lip.position.set(x, level + side * 0.02 * scale, thread.depth);
    return [collar, lip];
  });

  thread.to([x, y + 0.7 * scale], [x, y + 0.2 * scale], [x, y - 0.3 * scale]);
  return { group: new Group().add(fuse(beam, inlay, ...collars)) };
}
