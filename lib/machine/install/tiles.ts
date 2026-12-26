import type { Installer, Part } from "../core/part";
import { rowsOf, runAcross } from "../core/route";
import { createDisplay, DISPLAY } from "../parts/display";

const BEHIND_SCREEN = 0.05;

export const installTiles: Installer = ({ thread, media, edge }, fixtures) =>
  rowsOf(fixtures).flatMap((row) => {
    const parts = row.flatMap((slot): Part[] => {
      const picture = media.get(`tile/${slot.name}`);
      if (!picture) return [];
      const mark = thread.touch(slot.x, slot.y);
      return [createDisplay({ thread, x: slot.x, y: slot.y, scale: slot.width / DISPLAY.width, mark }, picture)];
    });
    runAcross(thread, row[0].y, edge, row.map(({ x }) => x), BEHIND_SCREEN);
    return parts;
  });
