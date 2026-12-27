import { Mesh, MeshLambertMaterial, PlaneGeometry } from "three";
import { walls, type WallColor } from "./core/palette";
import { surfaceOf, TILES } from "./core/surface";
import type { Room } from "./core/units";

const OVERHANG = 8;
const RELIEF: Record<WallColor, number> = { stone: 1.5, pine: 3.6, slate: 4, wine: 2.4, graphite: 3.4 };
const GLOSS: Record<WallColor, number> = { stone: 0.25, pine: 1, slate: 1, wine: 0.25, graphite: 1 };
const ROOM_LIGHT = "1.82";
const SUNLIT = "mix(0.3, 1.0, directLight.color.r / directionalLights[0].color.r)";
const TEXTURE = "pow(saturate(dot(normal, directLight.direction)) / directLight.direction.z, 6.0)";
const GLOW = `0.015 + uGloss * 0.0125 * exp(vScreen.y * 3.3 - vScreen.x * 0.95) * ${SUNLIT} * ${TEXTURE}`;
const VIGNETTE: Record<WallColor, number> = { stone: 0.12, pine: 0.4, slate: 0.4, wine: 0.4, graphite: 0.3 };

function createMaterial(color: WallColor) {
  const material = new MeshLambertMaterial({
    ...surfaceOf(color),
    color: walls[color],
    bumpScale: RELIEF[color],
  });
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uGloss = { value: GLOSS[color] };
    shader.uniforms.uVignette = { value: VIGNETTE[color] };
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", "#include <common>\nvarying vec2 vScreen;")
      .replace("#include <project_vertex>", "#include <project_vertex>\nvScreen = mvPosition.xy / -mvPosition.z;");
    shader.fragmentShader = shader.fragmentShader
      .replace("#include <common>", "#include <common>\nvarying vec2 vScreen;\nuniform float uVignette;\nuniform float uGloss;")
      .replace(
        "#include <lights_fragment_end>",
        `irradiance += vec3(${ROOM_LIGHT});\n#include <lights_fragment_end>`,
      )
      .replace(
        "#include <opaque_fragment>",
        `outgoingLight += ${GLOW};\noutgoingLight *= 1.0 - uVignette * smoothstep(0.05, 0.62, length(vec2(vScreen.x * 0.5, min(vScreen.y - 0.14, 0.0)))) * smoothstep(0.26, 0.0, vScreen.y);\n#include <opaque_fragment>`,
      );
  };
  return material;
}

export function createWall({ color, top, bottom }: Room, pageWidth: number, isLast: boolean) {
  const width = pageWidth + OVERHANG;
  const floor = isLast ? bottom - OVERHANG : bottom;
  const height = top - floor;
  const geometry = new PlaneGeometry(width, height);
  const uvs = geometry.getAttribute("uv");
  for (let index = 0; index < uvs.count; index += 1) {
    uvs.setXY(
      index,
      ((uvs.getX(index) - 0.5) * width) / TILES.x + 0.5,
      (uvs.getY(index) * height) / TILES.y,
    );
  }
  const wall = new Mesh(geometry, createMaterial(color));
  wall.position.y = (top + floor) / 2;
  wall.receiveShadow = true;
  return wall;
}
