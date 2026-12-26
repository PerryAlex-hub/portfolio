import type { WallColor } from "./palette";

export const PIXELS_PER_UNIT = 100;
const PORTRAIT_BELOW = 900;

export type FixtureKind = "letters" | "project" | "tile" | "role" | "trophy" | "coin" | "bell";

export type Slot = { x: number; y: number; width: number; height: number };
export type Fixture = Slot & { kind: FixtureKind; name: string };
export type Room = { color: WallColor; top: number; bottom: number; fixtures: Fixture[] };
export type PageLayout = { rooms: Room[]; width: number; portrait: boolean };

function toSlot(element: Element): Slot {
  const box = element.getBoundingClientRect();
  return {
    x: (box.left + box.width / 2 - document.documentElement.clientWidth / 2) / PIXELS_PER_UNIT,
    y: -(box.top + box.height / 2 + scrollY) / PIXELS_PER_UNIT,
    width: box.width / PIXELS_PER_UNIT,
    height: box.height / PIXELS_PER_UNIT,
  };
}

function toFixture(element: HTMLElement): Fixture {
  return {
    ...toSlot(element),
    kind: element.dataset.part as FixtureKind,
    name: element.dataset.name ?? "",
  };
}

export function measurePage(): PageLayout {
  const rooms = [...document.querySelectorAll<HTMLElement>("[data-room]")].map((element) => {
    const { y, height } = toSlot(element);
    return {
      color: element.dataset.room as WallColor,
      top: y + height / 2,
      bottom: y - height / 2,
      fixtures: [...element.querySelectorAll<HTMLElement>("[data-part]")].map(toFixture),
    };
  });
  return {
    rooms,
    width: document.documentElement.clientWidth / PIXELS_PER_UNIT,
    portrait: innerWidth < PORTRAIT_BELOW,
  };
}
