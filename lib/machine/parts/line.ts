import { BufferGeometry, Float32BufferAttribute, Group, Mesh, PointLight, SphereGeometry, Vector3 } from "three";
import { finish } from "../core/finish";
import type { Part } from "../core/part";
import { solid } from "../core/shapes";
import type { Thread } from "../core/Thread";

const SIDES = 10;
const INDICES_PER_SAMPLE = SIDES * 6;
const FORWARD = new Vector3(0, 0, 1);
const GLOW = { color: "#ffd08a", power: 4.4, reach: 4.6, height: 0.7 };
const SPARK = { every: "11.0", speed: "2.6", length: "0.8" };

function createTube({ path, radius }: Thread) {
  const positions: number[] = [];
  const normals: number[] = [];
  const lengths: number[] = [];
  const indices: number[] = [];
  const tangent = new Vector3();
  const across = new Vector3(0, 1, 0);
  const lift = new Vector3();
  const normal = new Vector3();
  let length = 0;

  path.forEach((point, sample) => {
    if (sample) length += point.distanceTo(path[sample - 1]);
    tangent.subVectors(path[Math.min(sample + 1, path.length - 1)], path[Math.max(sample - 1, 0)]).normalize();
    lift.crossVectors(tangent, FORWARD);
    if (lift.lengthSq() > 0.001) across.copy(lift).normalize();
    lift.crossVectors(tangent, across).normalize();
    for (let side = 0; side < SIDES; side += 1) {
      const angle = (side / SIDES) * Math.PI * 2;
      normal.copy(across).multiplyScalar(Math.cos(angle)).addScaledVector(lift, Math.sin(angle));
      normals.push(normal.x, normal.y, normal.z);
      positions.push(point.x + normal.x * radius, point.y + normal.y * radius, point.z + normal.z * radius);
      lengths.push(length);
      if (sample === path.length - 1) continue;
      const here = sample * SIDES + side;
      const beside = sample * SIDES + ((side + 1) % SIDES);
      indices.push(here, beside, here + SIDES, beside, beside + SIDES, here + SIDES);
    }
  });

  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(positions, 3));
  geometry.setAttribute("normal", new Float32BufferAttribute(normals, 3));
  geometry.setAttribute("along", new Float32BufferAttribute(lengths, 1));
  geometry.setIndex(indices);
  return geometry;
}

function createCurrent() {
  const clock = { value: 0 };
  const material = finish("gold").clone();
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = clock;
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", "#include <common>\nattribute float along;\nvarying float vAlong;")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nvAlong = along;");
    shader.fragmentShader = shader.fragmentShader
      .replace("#include <common>", "#include <common>\nvarying float vAlong;\nuniform float uTime;")
      .replace(
        "#include <emissivemap_fragment>",
        `#include <emissivemap_fragment>
        float behind = mod(uTime * ${SPARK.speed} - vAlong, ${SPARK.every});
        float spark = exp(-behind / ${SPARK.length}) * smoothstep(0.0, 0.3, behind);
        totalEmissiveRadiance += vec3(1.0, 0.82, 0.5) * spark * 1.25;`,
      );
  };
  return { material, clock };
}

export function createLine(thread: Thread, darknessAt: (y: number) => number): Part {
  const { material, clock } = createCurrent();
  const tube: Mesh = solid(createTube(thread), material);
  tube.frustumCulled = false;
  const tip = solid(new SphereGeometry(thread.radius * 1.9, 20, 14), finish("lamp"));
  tip.castShadow = false;
  const light = new PointLight(GLOW.color, GLOW.power, GLOW.reach, 1.6);
  const group = new Group();
  group.add(tube, tip, light);

  return {
    group,
    update(_travel, time, { center, reach }) {
      clock.value = time;
      const sample = Math.floor(thread.progress);
      const { path } = thread;
      const { from, until } = thread.between(center + reach, center - reach);
      tube.geometry.setDrawRange(from * INDICES_PER_SAMPLE, Math.max(Math.min(sample, until) - from, 0) * INDICES_PER_SAMPLE);
      tip.position.lerpVectors(path[sample], path[Math.min(sample + 1, path.length - 1)], thread.progress - sample);
      light.intensity += (GLOW.power * darknessAt(tip.position.y) - light.intensity) * 0.12;
      light.position.copy(tip.position).setZ(tip.position.z + GLOW.height);
    },
  };
}
