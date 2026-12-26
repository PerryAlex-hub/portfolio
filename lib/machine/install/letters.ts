import type { Installer } from "../core/part";
import { loopAt, runAcross } from "../core/route";
import { createLetters, setWord } from "../parts/letters";

const HELLO_TURNS = 3;
const OPEN_WALL = 1.6;

export const installLetters: Installer = ({ thread, font, scale, edge, lettering }, [slot]) => {
  const word = setWord(font, slot, slot.name);
  const top = slot.y + slot.height / 2;
  const radius = 0.55 * scale;
  thread.to(
    [edge * 0.86, top + 1.05 * scale],
    ...loopAt(edge * 0.42, top + 0.72 * scale, radius, -1, thread.depth, HELLO_TURNS),
    [-edge * 0.3, top + 0.95 * scale],
    [-edge + 0.5 * scale, top + 0.72 * scale],
  );
  const inside = Math.min(word.size * 0.06, thread.depth);
  const parts = [createLetters(thread, font, word, lettering)];
  if (edge - word.right < OPEN_WALL) {
    runAcross(thread, word.middle, edge, [slot.x], inside);
    return parts;
  }

  const below = slot.y - slot.height / 2 - 0.36 * scale;
  thread.to(
    [-edge, top + 0.3 * scale],
    [-edge, word.middle + 0.2 * scale],
    [-edge + 0.2 * scale, word.middle, inside],
    [(word.left + word.right) / 2, word.middle, inside],
    [word.right + 0.04 * scale, word.middle, inside],
    [word.right + 0.24 * scale, word.middle - 0.2 * scale],
    [word.right + 0.24 * scale, below + 0.24 * scale],
    [word.right + 0.48 * scale, below],
    [edge - 0.3 * scale, below],
    [edge, below - 0.3 * scale],
  );
  return parts;
};
