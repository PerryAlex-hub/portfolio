import { RepeatWrapping, SRGBColorSpace, TextureLoader, type Texture } from "three";
import type { WallColor } from "./palette";

export const TILES = { x: 6.4, y: 6.4 };

type Surface = { map: Texture; bumpMap: Texture };

const loader = new TextureLoader();
const surfaces = new Map<WallColor, Surface>();

async function loadLayer(color: WallColor, layer: "shade" | "relief") {
  const texture = await loader.loadAsync(`/walls/${color}-${layer}.webp`);
  texture.wrapS = RepeatWrapping;
  texture.wrapT = RepeatWrapping;
  texture.anisotropy = 4;
  return texture;
}

export async function loadSurface(color: WallColor) {
  if (surfaces.has(color)) return;
  const [map, bumpMap] = await Promise.all([loadLayer(color, "shade"), loadLayer(color, "relief")]);
  map.colorSpace = SRGBColorSpace;
  surfaces.set(color, { map, bumpMap });
}

export function surfaceOf(color: WallColor) {
  return surfaces.get(color);
}
