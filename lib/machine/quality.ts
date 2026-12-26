import type { WebGLRenderer } from "three";

const SAMPLE = 24;
const SLOW_FRAME = 1 / 42;
const HIDDEN_TAB = 0.25;
const STEP = 0.25;
const PIXEL_BUDGET = { touch: 2_600_000, desktop: 5_200_000 };

export function createQuality(renderer: WebGLRenderer, touch: boolean) {
  const { domElement } = renderer;
  const budget = touch ? PIXEL_BUDGET.touch : PIXEL_BUDGET.desktop;
  let ceiling = 2;
  let frames = 0;
  let total = 0;
  let saving = touch;

  return {
    get ratio() {
      const affordable = Math.sqrt(budget / (domElement.clientWidth * domElement.clientHeight));
      return Math.max(Math.min(devicePixelRatio, ceiling, affordable), 0.75);
    },
    get saving() {
      return saving;
    },
    judge(elapsed: number) {
      if (elapsed > HIDDEN_TAB) return false;
      frames += 1;
      total += elapsed;
      if (frames < SAMPLE) return false;
      const slow = total / frames > SLOW_FRAME;
      frames = 0;
      total = 0;
      if (slow && ceiling <= 1) saving = true;
      if (!slow || ceiling <= 1) return false;
      ceiling = Math.max(Math.min(ceiling, devicePixelRatio) - STEP, 1);
      return true;
    },
  };
}
