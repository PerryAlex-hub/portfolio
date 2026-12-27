import { CatmullRomCurve3, Vector3 } from "three";

const SAMPLES_PER_UNIT = 16;
const PACE = 2.6;
const LONG_AGO = 1000;
const TOUCH_WINDOW = 14;

export type Point = [x: number, y: number, z?: number];
export type Mark = number;
type Touch = { x: number; y: number; after: number; sample: number; time: number | null };

function countAbove(falling: number[], line: number) {
  let low = 0;
  let high = falling.length;
  while (low < high) {
    const middle = (low + high) >> 1;
    if (falling[middle] >= line) low = middle + 1;
    else high = middle;
  }
  return low;
}

export class Thread {
  readonly path: Vector3[] = [];
  private readonly stops: Vector3[] = [];
  private readonly touches: Touch[] = [];
  private readonly lowest: number[] = [];
  private readonly highest: number[] = [];
  private now = 0;
  progress = 0;

  constructor(
    start: Point,
    readonly radius: number,
    readonly depth: number,
  ) {
    this.to(start);
  }

  get x() {
    return this.stops[this.stops.length - 1].x;
  }

  get y() {
    return this.stops[this.stops.length - 1].y;
  }

  to(...points: Point[]) {
    points.forEach(([x, y, z]) => this.stops.push(new Vector3(x, y, z ?? this.depth)));
  }

  touch(x: number, y: number): Mark {
    this.touches.push({ x, y, after: this.stops.length - 1, sample: 0, time: null });
    return this.touches.length - 1;
  }

  weave() {
    const curve = new CatmullRomCurve3(this.stops, false, "centripetal");
    const spans = this.stops.length - 1;
    const starts: number[] = [];
    for (let span = 0; span < spans; span += 1) {
      starts.push(this.path.length);
      const steps = Math.max(3, Math.ceil(this.stops[span].distanceTo(this.stops[span + 1]) * SAMPLES_PER_UNIT));
      for (let step = 0; step < steps; step += 1) {
        this.path.push(curve.getPoint((span + step / steps) / spans));
      }
    }
    this.path.push(this.stops[spans].clone());

    this.path.forEach(({ y }, index) => {
      this.lowest.push(Math.min(y, this.lowest[index - 1] ?? y));
    });
    for (let index = this.path.length - 1; index >= 0; index -= 1) {
      this.highest[index] = Math.max(this.path[index].y, this.highest[index + 1] ?? -Infinity);
    }
    this.touches.forEach((touch) => {
      const from = starts[touch.after] ?? 0;
      const until = starts[touch.after + TOUCH_WINDOW] ?? this.path.length;
      let nearest = Infinity;
      for (let index = from; index < until; index += 1) {
        const distance = Math.hypot(this.path[index].x - touch.x, this.path[index].y - touch.y);
        if (distance < nearest) {
          nearest = distance;
          touch.sample = index;
        }
      }
    });
  }

  reaches(line: number) {
    return Math.max(countAbove(this.lowest, line) - 1, 0);
  }

  between(top: number, bottom: number) {
    return { from: this.reaches(top), until: Math.min(countAbove(this.highest, bottom), this.path.length - 1) };
  }

  crosses(center: number, height: number) {
    const drawn = this.lowest[Math.floor(this.progress)];
    return drawn < center + height / 2;
  }

  skipTo(sample: number) {
    this.progress = Math.max(this.progress, sample);
    this.touches.forEach((touch) => {
      if (touch.sample <= this.progress) touch.time = this.now - LONG_AGO;
    });
  }

  draw(sample: number, step: number) {
    this.now += step;
    const ahead = sample - this.progress;
    if (ahead <= 0) return false;
    this.progress = ahead < 0.5 ? sample : this.progress + ahead * (1 - Math.exp(-PACE * step));
    this.touches.forEach((touch) => {
      if (touch.time === null && touch.sample <= this.progress) touch.time = this.now;
    });
    return true;
  }

  since(mark: Mark) {
    const { time } = this.touches[mark];
    return time === null ? 0 : this.now - time;
  }

  settled(seconds: number) {
    return this.touches.every(({ time }) => time === null || this.now - time > seconds);
  }
}
