import { BoxGeometry, CylinderGeometry, Group, InstancedMesh, Object3D, } from "three";
import { finish, type Finish } from "../core/finish";
import { repeat, smooth } from "../core/motion";
import type { Contraption, Station } from "../core/part";
import { block, disc, fuse, solid } from "../core/shapes";
import { displayTop } from "./display";

const DRUM = { x: -0.5, y: 0.98, z: 0.55, radius: 0.66, width: 3.7, lines: 7 };
const TRACE = { count: 110, from: -2.15, to: 0.9, weight: 0.026 };
const PEN = { pivot: 2.05, stand: 1.3 };
const QUAKE = { every: 5.2, fade: 1.5, speed: 1.1, lasting: 4.6 };

function tremor(moment: number) {
  const since = repeat(moment, QUAKE.every);
  const strength = smooth(since * 5) * Math.exp(-since * QUAKE.fade);
  const shake = Math.sin(moment * 31) * 0.65 + Math.sin(moment * 53) * 0.35;
  return shake * (0.035 + strength * 0.5);
}

function createDrum() {
  const cylinder = (radius: number, width: number, x: number, name: Finish) => {
    const mesh = solid(new CylinderGeometry(radius, radius, width, 72), finish(name));
    mesh.rotation.z = Math.PI / 2;
    mesh.position.x = x;
    return mesh;
  };
  const end = DRUM.width / 2;
  const parts: Object3D[] = [cylinder(DRUM.radius, DRUM.width, 0, "paper"), cylinder(0.1, DRUM.width + 0.5, 0, "steel")];
  [-1, 1].forEach((side) => {
    parts.push(cylinder(DRUM.radius + 0.06, 0.1, side * end, "brass"));
    const leg = block(0.16, DRUM.y, 0.5, 0.03, finish("graphite"));
    leg.position.set(side * (end + 0.17), -DRUM.y / 2, -0.25);
    parts.push(leg);
  });
  for (let line = 1; line <= DRUM.lines; line += 1) {
    parts.push(cylinder(DRUM.radius + 0.003, 0.012, (line / (DRUM.lines + 1) - 0.5) * DRUM.width, "slate"));
  }
  return fuse(...parts);
}

function createPen(length: number) {
  const arm = block(length, 0.07, 0.06, 0.02, finish("steel"));
  arm.position.x = -length / 2;
  const nib = disc(0.075, 0.1, finish("ember"), 28);
  nib.position.set(-length, 0, -0.03);
  const hinge = disc(0.16, 0.16, finish("brass"), 36);
  hinge.position.z = -0.05;
  return fuse(arm, nib, hinge);
}

export function createSeismograph(station: Station): Contraption {
  const { thread, slot, scale } = station;
  const base = displayTop(station);
  const surface = DRUM.z + DRUM.radius;
  const reach = PEN.pivot - TRACE.to;
  const stride = (TRACE.to - TRACE.from) / TRACE.count;

  const drum = createDrum();
  drum.position.set(DRUM.x, DRUM.y, DRUM.z);
  const stand = block(0.2, PEN.stand, 0.2, 0.04, finish("graphite"));
  stand.position.set(PEN.pivot, PEN.stand / 2, surface - 0.18);
  const foot = block(0.62, 0.1, 0.9, 0.03, finish("walnut"));
  foot.position.set(PEN.pivot, 0.05, 0.33);
  const pen = createPen(reach);
  pen.position.set(PEN.pivot, DRUM.y, surface + 0.08);
  const trace = new InstancedMesh(new BoxGeometry(1, 1, 0.012), finish("ember"), TRACE.count);
  trace.frustumCulled = false;

  const instrument = new Group().add(drum, fuse(stand, foot), pen, trace);
  instrument.scale.setScalar(scale);
  instrument.position.set(slot.x, base, 0);
  const group = new Group().add(instrument);

  const started = thread.touch(slot.x + DRUM.x * scale, base + 0.5 * scale);
  const mark = new Object3D();

  return {
    group,
    update(travel, time) {
      const awake = smooth(thread.since(started) / 0.8);
      const now = time * QUAKE.speed + travel * 0.12 + 1;
      const heightAt = (step: number) => tremor(now - (step / TRACE.count) * QUAKE.lasting) * awake;
      let newer = heightAt(0);
      pen.rotation.z = -Math.asin(newer / reach);
      for (let step = 0; step < TRACE.count; step += 1) {
        const older = heightAt(step + 1);
        const middle = (newer + older) / 2;
        const rise = newer - older;
        mark.scale.set(Math.hypot(stride, rise) + TRACE.weight * 0.5, TRACE.weight, 1);
        mark.rotation.z = Math.atan2(rise, stride);
        mark.position.set(TRACE.to - (step + 0.5) * stride, DRUM.y + middle, DRUM.z + Math.sqrt(DRUM.radius ** 2 - middle ** 2) + 0.012);
        mark.updateMatrix();
        trace.setMatrixAt(step, mark.matrix);
        newer = older;
      }
      trace.instanceMatrix.needsUpdate = true;
    },
  };
}
