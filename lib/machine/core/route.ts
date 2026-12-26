import type { Point, Thread } from "./Thread";
import type { Slot } from "./units";

const ROWS_PER_UNIT = 5;
const LOOP_STEPS = 12;

export function rowsOf<T extends Slot>(slots: T[]) {
  const rows = new Map<number, T[]>();
  slots.forEach((slot) => {
    const key = Math.round(slot.y * ROWS_PER_UNIT);
    rows.set(key, [...(rows.get(key) ?? []), slot]);
  });
  return [...rows.values()];
}

export function runAcross(thread: Thread, y: number, edge: number, stops: number[] = [0], depth = thread.depth) {
  const direction = thread.x > 0 ? -1 : 1;
  const corner = Math.min(edge * 0.06, 0.32);
  const inOrder = [...stops].sort((a, b) => (a - b) * direction);
  thread.to(
    [-direction * edge, y + corner * 2.4],
    [-direction * edge, y + corner, depth],
    [-direction * (edge - corner), y, depth],
    ...inOrder.map((x): Point => [x, y, depth]),
    [direction * (edge - corner), y, depth],
    [direction * edge, y - corner],
  );
}

export function loopAt(x: number, y: number, radius: number, direction: number, depth: number, turns = 1) {
  const steps = LOOP_STEPS * turns;
  return Array.from({ length: steps + 1 }, (_, step): Point => {
    const angle = (step / LOOP_STEPS) * Math.PI * 2;
    const advance = turns > 1 ? (step / steps - 0.5) * (turns - 1) * radius * 0.75 : 0;
    return [
      x + direction * (Math.sin(angle) * radius + advance),
      y + (1 - Math.cos(angle)) * radius,
      depth * (1 + (step / steps) * 1.4 * Math.sqrt(turns)),
    ];
  });
}
