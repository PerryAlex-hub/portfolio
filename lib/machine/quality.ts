import type { WebGLRenderer } from "three";

const TRIAL = { frames: 6, seconds: 0.2 };
const FRAME_COST = 0.006;
const SAMPLE = 14;
const SLOW_FRAME = { touch: 1 / 28, desktop: 1 / 46 };
const COMFORT = 0.7;
const HIDDEN_TAB = 0.25;
const STEP = 0.25;
const SHARPEST = { touch: 3, desktop: 2 };
const OPENING = { touch: 2, desktop: 1.5 };
const SOFTEST = { touch: 1.5, desktop: 1 };
const PACE = { full: 1 / 95, calm: 1 / 34 };

export function createQuality(renderer: WebGLRenderer, touch: boolean) {
  const device = touch ? "touch" : "desktop";
  const sharpest = Math.min(devicePixelRatio, SHARPEST[device]);
  const softest = Math.min(devicePixelRatio, SOFTEST[device]);
  const opening = Math.min(devicePixelRatio, OPENING[device]);
  const pixel = new Uint8Array(4);
  let ratio = opening;
  let frames = 0;
  let slow = 0;
  let saving = false;

  const time = (render: () => void) => {
    const context = renderer.getContext();
    const started = performance.now();
    render();
    context.readPixels(0, 0, 1, 1, context.RGBA, context.UNSIGNED_BYTE, pixel);
    return (performance.now() - started) / 1000;
  };

  const quickest = (render: () => void) => {
    let best = Infinity;
    let spent = 0;
    for (let trial = 0; trial < TRIAL.frames && spent < TRIAL.seconds; trial += 1) {
      const cost = time(render);
      best = Math.min(best, cost);
      spent += cost;
    }
    return best;
  };

  return {
    get ratio() {
      return ratio;
    },
    calibrate(render: () => void) {
      const affordable = ratio * Math.sqrt(FRAME_COST / Math.max(quickest(render), 0.0005));
      const least = affordable >= opening * COMFORT ? opening : softest;
      saving = affordable < softest * COMFORT;
      ratio = Math.min(Math.max(affordable, least), sharpest);
    },
    pace: (resting: boolean) => (resting || saving ? PACE.calm : PACE.full),
    judge(elapsed: number) {
      if (saving || elapsed > HIDDEN_TAB) return false;
      frames += 1;
      if (elapsed > SLOW_FRAME[device]) slow += 1;
      if (frames < SAMPLE) return false;
      const struggling = slow > frames / 2;
      frames = 0;
      slow = 0;
      if (!struggling) return false;
      saving = ratio <= softest;
      ratio = Math.max(ratio - STEP, softest);
      return !saving;
    },
  };
}
