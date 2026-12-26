import { Box3, Group } from "three";
import type { assemble } from "./assemble";
import { settle } from "./core/motion";
import type { Part } from "./core/part";

const RECESS = 1.7;
const EMERGE = 1.1;
const STAGGER = 0.05;
const REST = 4;
const TIP_LINE = 0.24;

type Actor = Part & { holder: Group; top: number; bottom: number; entrance: number | null };
export type View = { travel: number; center: number; height: number; reach: number; ended: boolean };

function cast(part: Part): Actor {
  const holder = new Group();
  holder.add(part.group);
  const { min, max } = new Box3().setFromObject(holder);
  return { ...part, holder, top: max.y, bottom: min.y, entrance: null };
}

export function createStage({ thread, parts, line }: ReturnType<typeof assemble>, still: boolean) {
  const actors = parts.map(cast);
  const group = new Group();
  group.add(line.group, ...actors.map(({ holder }) => holder));
  let now = 0;

  const target = ({ center, height, ended }: View) =>
    still || ended ? thread.path.length - 1 : thread.reaches(center - height * TIP_LINE);

  const enter = (actor: Actor, order: number) => {
    if (actor.entrance === null) actor.entrance = now + order * STAGGER;
    const elapsed = still ? EMERGE : now - actor.entrance;
    actor.holder.position.z = (settle(elapsed / EMERGE) - 1) * RECESS;
    return elapsed < EMERGE;
  };

  return {
    group,
    resume: (view: View) => thread.skipTo(target(view)),
    update(view: View, step: number) {
      now += step;
      const drawing = thread.draw(target(view), step);
      const life = still ? 0 : now;
      let entering = 0;
      let lively = false;
      actors.forEach((actor) => {
        const visible = actor.bottom < view.center + view.reach && actor.top > view.center - view.reach;
        actor.holder.visible = visible;
        if (!visible) return;
        if (enter(actor, entering)) entering += 1;
        actor.update?.(view.travel, life);
        lively ||= Boolean(actor.lively);
      });
      line.update?.(view.travel, life);
      const busy = drawing || entering > 0 || !thread.settled(REST);
      return { busy, lively: !still && (lively || thread.crosses(view.center, view.height)) };
    },
  };
}

export type Stage = ReturnType<typeof createStage>;
