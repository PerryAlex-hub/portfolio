import type { Installer, Part, Workshop } from "./core/part";
import { Thread } from "./core/Thread";
import type { Fixture, FixtureKind, PageLayout } from "./core/units";
import { installLetters } from "./install/letters";
import { installProjects } from "./install/projects";
import { installRoles } from "./install/roles";
import { installTiles } from "./install/tiles";
import { createBell } from "./parts/bell";
import { createCoins } from "./parts/coins";
import { createFloor } from "./parts/floor";
import { createLine } from "./parts/line";
import { createTrophies } from "./parts/trophies";

const PALE_GLOW = 0.16;
const MARGIN = { share: 0.026, least: 0.1, most: 0.44 };

const INSTALLERS: Record<FixtureKind, Installer> = {
  letters: installLetters,
  project: installProjects,
  tile: installTiles,
  role: installRoles,
  trophy: ({ thread, font, edge, portrait }, slots) => [createTrophies(thread, font, slots, edge, portrait)],
  coin: ({ thread, edge }, slots) => [createCoins(thread, slots, edge)],
  bell: ({ thread, edge }, [slot]) => [createBell(thread, slot, edge)],
};

function groupByKind(fixtures: Fixture[]) {
  return fixtures.reduce<Fixture[][]>((runs, fixture) => {
    const current = runs.at(-1);
    if (current?.[0].kind === fixture.kind) current.push(fixture);
    else runs.push([fixture]);
    return runs;
  }, []);
}

export function assemble({ rooms, width, portrait }: PageLayout, supplies: Pick<Workshop, "font" | "media">) {
  const scale = portrait ? 0.56 : 1;
  const edge = width / 2 - Math.min(Math.max(width * MARGIN.share, MARGIN.least), MARGIN.most);
  const [opening] = rooms[0].fixtures;
  const start = opening.y + opening.height / 2 + 1.2 * scale;
  const thread = new Thread([width / 2 + 1, start], portrait ? 0.027 : 0.036, portrait ? 0.14 : 0.2);
  const lettering = rooms[0].color === "stone" ? "graphite" : "ivory";
  const workshop: Workshop = { ...supplies, thread, scale, edge, portrait, lettering };
  const parts: Part[] = [];

  rooms.forEach(({ fixtures, bottom }, index) => {
    groupByKind(fixtures).forEach((run) => parts.push(...INSTALLERS[run[0].kind](workshop, run)));
    if (index === rooms.length - 1) return;
    const side = thread.x >= 0 ? 1 : -1;
    parts.push(createFloor(thread, bottom, side * edge, width, scale));
  });

  thread.weave();
  const darknessAt = (y: number) =>
    rooms.find(({ bottom }) => y > bottom)?.color === "stone" ? PALE_GLOW : 1;
  return { thread, parts, line: createLine(thread, darknessAt) };
}
