import { CanvasTexture, Group, MeshStandardMaterial, SRGBColorSpace, TorusGeometry, type Texture } from "three";
import { iconPath, type Technology } from "@/content/technologies";
import { finish } from "../core/finish";
import { tones } from "../core/palette";
import { disc, fuse, sheet, solid } from "../core/shapes";

const SIZE = 320;
const faces = new Map<Technology, Texture>();

function iconFace(name: Technology) {
  const existing = faces.get(name);
  if (existing) return existing;
  const canvas = document.createElement("canvas");
  canvas.width = SIZE;
  canvas.height = SIZE;
  const context = canvas.getContext("2d");
  if (context) {
    context.scale(SIZE / 24, SIZE / 24);
    context.fillStyle = tones.ivory;
    context.fill(new Path2D(iconPath(name)));
  }
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 8;
  faces.set(name, texture);
  return texture;
}

export function createCoin(name: Technology, radius: number) {
  const coin = new Group();
  const depth = radius * 0.3;
  const body = disc(radius, depth, finish("graphite"), 64);
  const rim = solid(new TorusGeometry(radius * 0.97, radius * 0.045, 12, 64), finish("brass"));
  rim.position.z = depth;
  const groove = solid(new TorusGeometry(radius * 0.8, radius * 0.014, 8, 56), finish("steel"));
  groove.position.z = depth;
  const icon = sheet(
    radius * 0.96,
    radius * 0.96,
    0.001,
    new MeshStandardMaterial({ map: iconFace(name), transparent: true, roughness: 0.6 }),
  );
  icon.position.z = depth + 0.006;
  coin.add(fuse(body, rim, groove), icon);
  return coin;
}
