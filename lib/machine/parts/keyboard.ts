import { Group, Shape } from "three";
import { finish, type Finish } from "../core/finish";
import { glideThrough, pulse, repeat } from "../core/motion";
import { tones } from "../core/palette";
import type { Contraption, Station } from "../core/part";
import { block, extrude, solid } from "../core/shapes";
import { label } from "../core/text";
import { DISPLAY, displayTop } from "./display";

const KEYS: { x: number; glyph: string; cap: Finish; ink: string }[] = [
  { x: -1.8, glyph: "{ }", cap: "graphite", ink: tones.ivory },
  { x: -0.6, glyph: "if", cap: "ivory", ink: tones.ink },
  { x: 0.6, glyph: "=>", cap: "ivory", ink: tones.ink },
  { x: 1.8, glyph: "Run", cap: "brass", ink: tones.ink },
];
const KEY = { size: 1.08, depth: 0.92, rest: 0.58 };
const TYPING = { every: 3.6, gap: 0.55 };
const TRAY = { width: 5.05, height: 0.32, depth: 1.12 };
const PEOPLE: { name: string; tag: Finish; ink: string; stops: [number, number][] }[] = [
  { name: "You", tag: "ivory", ink: tones.ink, stops: [[-0.55, 0.32], [0.35, 0.3], [0.62, 1.28], [-0.4, 0.75]] },
  { name: "Ada", tag: "ember", ink: tones.ivory, stops: [[1.35, -0.35], [0.85, -0.65], [1.15, -0.85], [1.5, -0.6]] },
];

function createPointer(name: string, tag: Finish, ink: string, scale: number) {
  const arrow = new Shape();
  arrow.moveTo(0, 0);
  arrow.lineTo(0.02, -0.42);
  arrow.lineTo(0.12, -0.31);
  arrow.lineTo(0.3, -0.29);
  arrow.closePath();
  const tip = solid(extrude(arrow, 0.05, 0.01), finish(tag));
  const plate = block(0.62, 0.28, 0.05, 0.04, finish(tag));
  plate.position.set(0.58, -0.5, 0);
  const text = label(name, ink, 0.54, 0.24);
  text.position.set(0.58, -0.5, 0.055);
  const pointer = new Group();
  pointer.add(tip, plate, text);
  pointer.scale.setScalar(scale);
  return pointer;
}

export function createKeyboard(station: Station): Contraption {
  const { thread, slot, scale } = station;
  const base = displayTop(station);
  const group = new Group();
  const tray = block(TRAY.width * scale, TRAY.height * scale, TRAY.depth * scale, 0.04 * scale, finish("graphite"));
  tray.position.set(slot.x, base + (TRAY.height / 2) * scale, 0);
  group.add(tray);

  const keys = KEYS.map(({ x, glyph, cap, ink }) => {
    const key = new Group();
    const body = block(KEY.size * scale, KEY.size * scale, KEY.depth * scale, 0.1 * scale, finish(cap));
    const face = label(glyph, ink, 0.8 * scale, 0.5 * scale);
    face.position.z = KEY.depth * scale + 0.006;
    key.add(body, face);
    const home = base + (TRAY.height + KEY.rest) * scale;
    key.position.set(slot.x + x * scale, home, 0.08 * scale);
    group.add(key);
    return { key, home, mark: thread.touch(slot.x + x * scale, base + 0.5 * scale) };
  });

  const pointers = PEOPLE.map(({ name, tag, ink, stops }, index) => {
    const pointer = createPointer(name, tag, ink, scale);
    group.add(pointer);
    return { pointer, stops, delay: index * 1.3 };
  });

  return {
    group,
    update(travel, time) {
      keys.forEach(({ key, home, mark }, index) => {
        key.position.y = home - Math.max(pulse(thread.since(mark), 0.6), pulse(repeat(time, TYPING.every, index * TYPING.gap), 0.34)) * 0.13 * scale;
      });
      pointers.forEach(({ pointer, stops, delay }) => {
        const [x, y] = glideThrough(stops, time + travel * 0.35 + delay, 2.4);
        pointer.position.set(
          slot.x + x * scale,
          slot.y + (DISPLAY.center + y) * scale,
          0.36 * scale,
        );
      });
    },
  };
}
