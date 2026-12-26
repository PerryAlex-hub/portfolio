import { CanvasTexture, Color, Group, MeshBasicMaterial, SRGBColorSpace, type Texture } from "three";
import { finish } from "../core/finish";
import { smooth } from "../core/motion";
import type { Part, Station } from "../core/part";
import { block, disc, fuse, sheet } from "../core/shapes";
import type { Mark, Thread } from "../core/Thread";
import type { Slot } from "../core/units";

export const DISPLAY = { width: 5.1, height: 3.3, depth: 0.24, center: -1.05, bezel: 0.1 };
const SHELF = { height: 0.11, depth: 1.25, overhang: 0.24, gap: 0.06 };
const ASLEEP = 0.45;
const WAKE = 0.9;

export function displayScale({ width, height }: Pick<Slot, "width" | "height">) {
  return Math.min(width / 6, height / 6.1);
}

export function displayTop({ slot, scale }: Station) {
  return slot.y + (DISPLAY.center + DISPLAY.height / 2 + SHELF.gap + SHELF.height) * scale;
}

export function createShelf({ slot, scale }: Station) {
  const width = (DISPLAY.width + SHELF.overhang) * scale;
  const shelf = block(width, SHELF.height * scale, SHELF.depth * scale, 0.02 * scale, finish("walnut"));
  const inlay = block(width - 0.06 * scale, 0.016 * scale, 0.01 * scale, 0.002, finish("brass"));
  inlay.position.z = SHELF.depth * scale;
  const board = fuse(shelf, inlay);
  board.position.set(slot.x, slot.y + (DISPLAY.center + DISPLAY.height / 2 + SHELF.gap + SHELF.height / 2) * scale, 0);
  return board;
}

let sheen: CanvasTexture | undefined;

function drawSheen() {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 160;
  const context = canvas.getContext("2d");
  if (context) {
    const gradient = context.createLinearGradient(0, 0, 200, 170);
    gradient.addColorStop(0, "rgba(255, 255, 255, 0.07)");
    gradient.addColorStop(0.42, "rgba(255, 255, 255, 0.02)");
    gradient.addColorStop(0.425, "rgba(255, 255, 255, 0)");
    context.fillStyle = gradient;
    context.fillRect(0, 0, 256, 160);
  }
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  return texture;
}

type Mount = { thread: Thread; x: number; y: number; scale: number; mark: Mark };

export function createDisplay({ thread, x, y, scale, mark }: Mount, picture: Texture): Part {
  const width = DISPLAY.width * scale;
  const height = DISPLAY.height * scale;
  const depth = DISPLAY.depth * scale;
  const inset = DISPLAY.bezel * 2 * scale;
  const shell = block(width, height, depth, 0.12 * scale, finish("steel"));
  const bezel = block(width - 0.035 * scale, height - 0.035 * scale, 0.02 * scale, 0.105 * scale, finish("graphite"));
  bezel.position.z = depth - 0.006 * scale;
  const camera = disc(0.018 * scale, 0.006 * scale, finish("slate"), 16);
  camera.position.set(0, height / 2 - 0.05 * scale, depth + 0.014 * scale);

  const screen = new MeshBasicMaterial({ map: picture, toneMapped: false });
  const panel = sheet(width - inset, height - inset, 0.05 * scale, screen);
  panel.position.z = depth + 0.018 * scale;
  sheen ??= drawSheen();
  const glass = sheet(
    width - inset,
    height - inset,
    0.05 * scale,
    new MeshBasicMaterial({ map: sheen, transparent: true, toneMapped: false, depthWrite: false }),
  );
  glass.position.z = depth + 0.024 * scale;

  const group = new Group();
  group.add(fuse(shell, bezel, camera), panel, glass);
  group.position.set(x, y, 0);
  const light = new Color();

  return {
    group,
    update() {
      const awake = ASLEEP + (1 - ASLEEP) * smooth(thread.since(mark) / WAKE);
      screen.color.copy(light.setScalar(awake));
    },
  };
}
