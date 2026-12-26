import { Group } from "three";
import type { Font } from "three/examples/jsm/loaders/FontLoader.js";
import { finish, type Finish } from "../core/finish";
import { pulse } from "../core/motion";
import type { Part } from "../core/part";
import { extrude, solid } from "../core/shapes";
import type { Thread } from "../core/Thread";
import type { Slot } from "../core/units";

const CAP_HEIGHT = 0.686;
const TRACKING = 0.02;

type Word = { letters: { glyph: string; x: number; width: number }[]; size: number; left: number; right: number; middle: number };

export function setWord(font: Font, slot: Slot, text: string): Word {
  const glyphs = font.data.glyphs as Record<string, { ha: number }>;
  const advances = [...text].map((glyph) => glyphs[glyph].ha / font.data.resolution + TRACKING);
  const total = advances.reduce((sum, advance) => sum + advance, 0);
  const size = Math.min(slot.width / total, slot.height / CAP_HEIGHT);
  const left = slot.x - slot.width / 2;
  const letters = [...text].map((glyph, index) => ({
    glyph,
    x: left + advances.slice(0, index).reduce((sum, advance) => sum + advance, 0) * size,
    width: advances[index] * size,
  }));
  return { letters, size, left, right: left + total * size, middle: slot.y - slot.height / 2 + size * CAP_HEIGHT * 0.5 };
}

export function createLetters(thread: Thread, font: Font, { letters, size, middle }: Word, material: Finish): Part {
  const depth = Math.min(size * 0.17, 0.44);
  const group = new Group();
  const keys = letters.map(({ glyph, x, width }) => {
    const mesh = solid(extrude(font.generateShapes(glyph, size), depth, size * 0.009), finish(material));
    mesh.position.set(x, middle - size * CAP_HEIGHT * 0.5, 0);
    group.add(mesh);
    return { mesh, mark: thread.touch(x + width / 2, middle) };
  });

  return {
    group,
    update() {
      keys.forEach(({ mesh, mark }) => {
        mesh.position.z = pulse(thread.since(mark), 0.9) * size * 0.07;
      });
    },
  };
}
