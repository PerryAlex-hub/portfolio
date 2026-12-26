import { Group } from "three";
import type { Technology } from "@/content/technologies";
import { settle } from "../core/motion";
import type { Part } from "../core/part";
import { rowsOf, runAcross } from "../core/route";
import type { Thread } from "../core/Thread";
import type { Fixture } from "../core/units";
import { createCoin } from "./coin";

const TURN = 1.2;
const INSIDE = 0.06;

export function createCoins(thread: Thread, fixtures: Fixture[], edge: number): Part {
  const group = new Group();
  const coins = rowsOf(fixtures).flatMap((row) => {
    const placed = row.map(({ x, y, width, name }) => {
      const radius = width / 2;
      const coin = createCoin(name as Technology, radius);
      coin.position.set(x, y, 0);
      group.add(coin);
      return { coin, radius, mark: thread.touch(x, y) };
    });
    runAcross(thread, row[0].y, edge, row.map(({ x }) => x), INSIDE);
    return placed;
  });

  return {
    group,
    update() {
      coins.forEach(({ coin, radius, mark }) => {
        const turn = settle(thread.since(mark) / TURN) * Math.PI * 2;
        coin.rotation.y = turn;
        coin.position.z = 0.02 + Math.abs(Math.sin(turn)) * radius;
      });
    },
  };
}
