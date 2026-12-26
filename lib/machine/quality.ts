import type { WebGLRenderer } from "three";

const SAMPLE = 24;
const SLOW_FRAME = { touch: 1 / 24, desktop: 1 / 42 };
const HIDDEN_TAB = 0.25;
const STEP = 0.25;
const PIXEL_BUDGET = { touch: 4_200_000, desktop: 6_600_000 };
const SHARPEST = 3;
const SOFTEST = { touch: 2, desktop: 1 };

export function createQuality(renderer: WebGLRenderer, touch: boolean) {
  const { domElement } = renderer;
  const device = touch ? "touch" : "desktop";
  const budget = PIXEL_BUDGET[device];
  const floor = Math.min(SOFTEST[device], devicePixelRatio);
  let ceiling = Math.min(devicePixelRatio, SHARPEST);
  let frames = 0;
  let total = 0;
  let saving = touch;

  return {
    get ratio() {
      const affordable = Math.sqrt(budget / (domElement.clientWidth * domElement.clientHeight));
      return Math.max(Math.min(ceiling, affordable), Math.min(floor, 1));
    },
    get saving() {
      return saving;
    },
    judge(elapsed: number) {
      if (elapsed > HIDDEN_TAB) return false;
      frames += 1;
      total += elapsed;
      if (frames < SAMPLE) return false;
      const slow = total / frames > SLOW_FRAME[device];
      frames = 0;
      total = 0;
      if (slow && ceiling <= floor) saving = true;
      if (!slow || ceiling <= floor) return false;
      ceiling = Math.max(ceiling - STEP, floor);
      return true;
    },
  };
}
