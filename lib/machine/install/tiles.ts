import type { Installer, Part } from "../core/part";
import { rowsOf, runAcross } from "../core/route";
import type { Slot } from "../core/units";
import { createDisplay, DISPLAY } from "../parts/display";

const DEEPEST = 0.05;
const INSET = 0.4;

function behind(row: Slot[]) {
  const thinnest = Math.min(...row.map(({ width }) => (width / DISPLAY.width) * DISPLAY.depth));
  return Math.min(thinnest / 2, DEEPEST);
}

export const installTiles: Installer = ({ thread, media, edge }, fixtures) =>
  rowsOf(fixtures).flatMap((row) => {
    const parts = row.flatMap((slot): Part[] => {
      const picture = media.get(`tile/${slot.name}`);
      if (!picture) return [];
      const mark = thread.touch(slot.x, slot.y);
      return [createDisplay({ thread, x: slot.x, y: slot.y, scale: slot.width / DISPLAY.width, mark }, picture)];
    });
    const stops = row.flatMap(({ x, width }) => [x - width * INSET, x, x + width * INSET]);
    runAcross(thread, row[0].y, edge, stops, behind(row));
    return parts;
  });
