import type { Group, Texture } from "three";
import type { Font } from "three/examples/jsm/loaders/FontLoader.js";
import type { Finish } from "./finish";
import type { Point, Thread } from "./Thread";
import type { Fixture, Slot } from "./units";

export type View = { travel: number; center: number; height: number; reach: number; ended: boolean };

export type Part = {
  group: Group;
  lively?: boolean;
  update?: (travel: number, time: number, view: View) => void;
};

export type Contraption = Part & { path?: Point[] };

export type Station = {
  thread: Thread;
  slot: Slot;
  scale: number;
  font: Font;
};

export type Workshop = {
  thread: Thread;
  font: Font;
  media: Map<string, Texture>;
  scale: number;
  edge: number;
  portrait: boolean;
  lettering: Finish;
};

export type Installer = (workshop: Workshop, fixtures: Fixture[]) => Part[];
