import { CanvasTexture, SRGBColorSpace, type Texture, type WebGLRenderer } from "three";
import { findProject, type ScreenMedia } from "@/content/projects";
import { tones } from "./core/palette";
import type { Fixture } from "./core/units";
import { DISPLAY } from "./parts/display";

const RATIO = (DISPLAY.width - DISPLAY.bezel * 2) / (DISPLAY.height - DISPLAY.bezel * 2);
const WIDEST = { tile: 900, phone: 1000, desktop: 1440 };
const CODE = { width: 1500, height: 956, margin: 120, size: 58, leading: 98 };

function prepare<T extends Texture>(texture: T, ratio: number) {
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 8;
  if (ratio > RATIO) {
    texture.repeat.x = RATIO / ratio;
    texture.offset.x = (1 - texture.repeat.x) / 2;
  } else {
    texture.repeat.y = ratio / RATIO;
    texture.offset.y = 1 - texture.repeat.y;
  }
  return texture;
}

function createCode({ code, accent }: { code: string; accent: string }) {
  const canvas = document.createElement("canvas");
  canvas.width = CODE.width;
  canvas.height = CODE.height;
  const context = canvas.getContext("2d");
  const lines = code.split("\n");
  const first = (CODE.height - (lines.length - 1) * CODE.leading) / 2 + CODE.size * 0.35;
  if (context) {
    context.fillStyle = "#1b1d20";
    context.fillRect(0, 0, CODE.width, CODE.height);
    context.font = `500 ${CODE.size}px ui-monospace, Menlo, Consolas, monospace`;
    lines.forEach((line, index) => {
      context.fillStyle = line.includes(accent) ? tones.brass : tones.ivory;
      context.fillText(line, CODE.margin, first + index * CODE.leading);
    });
  }
  return prepare(new CanvasTexture(canvas), CODE.width / CODE.height);
}

async function createPage(src: string, limit: number) {
  const image = new Image();
  image.src = src;
  await image.decode();
  const width = Math.min(image.naturalWidth, limit);
  const height = Math.round((image.naturalHeight / image.naturalWidth) * width);
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = Math.max(Math.round(width / RATIO), height);
  const context = canvas.getContext("2d");
  if (context) {
    context.filter = "blur(24px)";
    context.drawImage(image, 0, image.naturalHeight - 8, image.naturalWidth, 4, -40, height - 60, width + 80, canvas.height);
    context.filter = "none";
    context.drawImage(image, 0, 0, width, height);
  }
  return prepare(new CanvasTexture(canvas), canvas.width / canvas.height);
}

function loadScreen(screen: ScreenMedia, limit: number): Texture | Promise<Texture> {
  return screen.kind === "code" ? createCode(screen) : createPage(screen.src, limit);
}

export function createMediaLibrary(renderer: WebGLRenderer, touch: boolean) {
  const media = new Map<string, Texture>();

  const loadFixture = async ({ kind, name }: Fixture) => {
    const key = `${kind}/${name}`;
    const project = findProject(name);
    if (!project || media.has(key) || (kind !== "project" && kind !== "tile")) return;
    const texture = await loadScreen(project.screen, kind === "tile" ? WIDEST.tile : WIDEST[touch ? "phone" : "desktop"]);
    renderer.initTexture(texture);
    media.set(key, texture);
  };

  return {
    media,
    load(fixtures: Fixture[], onStep: (share: number) => void) {
      let loaded = 0;
      const track = async (fixture: Fixture) => {
        await loadFixture(fixture);
        loaded += 1;
        onStep(loaded / fixtures.length);
      };
      return Promise.all(fixtures.map(track));
    },
  };
}
