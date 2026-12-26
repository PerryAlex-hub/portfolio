const LONGEST_WAIT = 2800;
const FINISHING_TIME = 260;

export function reportLoading(percent: number) {
  document.documentElement.style.setProperty("--progress", String(Math.round(percent)));
}

export function finishLoading() {
  const { dataset } = document.documentElement;
  if (dataset.loaded) return;
  reportLoading(100);
  setTimeout(() => {
    dataset.loaded = "true";
  }, FINISHING_TIME);
}

export function limitLoading() {
  const timer = setTimeout(finishLoading, LONGEST_WAIT);
  return () => clearTimeout(timer);
}
