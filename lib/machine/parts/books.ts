import { Group } from "three";
import { finish, type Finish } from "../core/finish";
import { pulse, repeat, wobble } from "../core/motion";
import type { Contraption, Station } from "../core/part";
import { block, fuse } from "../core/shapes";
import { displayTop } from "./display";

const STACKS: { x: number; covers: Finish[] }[] = [
  { x: -1.65, covers: ["wine", "ivory", "slate", "graphite", "ivory"] },
  { x: 0, covers: ["slate", "ivory", "wine"] },
  { x: 1.65, covers: ["graphite", "ivory"] },
];
const PICK = { every: 6, gap: 1.7, held: 1.9 };
const BOOK = { width: 1.4, height: 0.3, depth: 1.02 };

function createBook(cover: Finish, scale: number, level: number) {
  const cloth = finish(cover);
  const slab = (width: number, height: number, depth: number, name: Finish) =>
    block(width * scale, height * scale, depth * scale, 0.02 * scale, finish(name));
  const pages = slab(BOOK.width - 0.1, BOOK.height - 0.1, BOOK.depth - 0.06, "paper");
  const boards = [-1, 1].map((side) => {
    const board = slab(BOOK.width, 0.045, BOOK.depth, cover);
    board.position.y = side * (BOOK.height / 2 - 0.03) * scale;
    return board;
  });
  const spine = block(BOOK.width * scale, (BOOK.height - 0.015) * scale, 0.09 * scale, 0.03 * scale, cloth);
  spine.position.z = (BOOK.depth - 0.05) * scale;
  const bands = [-0.5, -0.44, 0.5].map((x) => {
    const band = slab(0.022, BOOK.height - 0.02, 0.02, cover === "ivory" ? "graphite" : "brass");
    band.position.set(x * scale, 0, (BOOK.depth + 0.026) * scale);
    return band;
  });
  const book = fuse(pages, ...boards, spine, ...bands);
  book.rotation.y = Math.sin(level * 2.3) * 0.09;
  return book;
}

export function createBooks(station: Station): Contraption {
  const { thread, slot, scale } = station;
  const base = displayTop(station);
  const group = new Group();
  const stacks = STACKS.map(({ x, covers }) => {
    const books = covers.map((cover, level) => {
      const book = createBook(cover, scale, level + x);
      const home = base + (level + 0.5) * BOOK.height * scale;
      book.position.set(slot.x + x * scale, home, 0.08 * scale);
      group.add(book);
      return { book, home, level };
    });
    const mark = thread.touch(slot.x + x * scale, base + 0.5 * scale);
    return { books, mark };
  });

  return {
    group,
    update(travel, time) {
      stacks.forEach(({ books, mark }, stack) => {
        const picked = pulse(repeat(time + travel * 0.2, PICK.every, stack * PICK.gap), PICK.held) * 0.3 * scale;
        const elapsed = thread.since(mark);
        books.forEach(({ book, home, level }) => {
          const lag = Math.max(elapsed - (books.length - level) * 0.03, 0);
          const lift = level === books.length - 1 ? picked : 0;
          book.position.z = lift;
          book.position.y = home + lift * 0.3 + Math.max(wobble(lag, 11, 5), 0) * 0.06 * scale * level;
        });
      });
    },
  };
}
