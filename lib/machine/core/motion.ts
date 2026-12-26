export function wobble(elapsed: number, stiffness = 24, damping = 6) {
  return Math.exp(-damping * elapsed) * Math.sin(stiffness * elapsed);
}

export function pulse(elapsed: number, duration: number) {
  return elapsed < duration ? Math.sin((elapsed / duration) * Math.PI) : 0;
}

export function smooth(amount: number) {
  const held = Math.min(Math.max(amount, 0), 1);
  return held * held * (3 - 2 * held);
}

export function settle(amount: number) {
  return 1 - (1 - Math.min(Math.max(amount, 0), 1)) ** 4;
}

export function repeat(time: number, every: number, offset = 0) {
  return (((time - offset) % every) + every) % every;
}

export function glideThrough<T extends [number, number]>(stops: T[], time: number, stay: number): [number, number] {
  const step = Math.floor(time / stay);
  const amount = smooth((time / stay - step) * 1.8);
  const [fromX, fromY] = stops[step % stops.length];
  const [toX, toY] = stops[(step + 1) % stops.length];
  return [fromX + (toX - fromX) * amount, fromY + (toY - fromY) * amount];
}
