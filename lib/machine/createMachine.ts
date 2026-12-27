import {
  Group,
  MathUtils,
  Mesh,
  NeutralToneMapping,
  type Object3D,
  PCFSoftShadowMap,
  PerspectiveCamera,
  Scene,
  WebGLRenderer,
} from "three";
import { FontLoader } from "three/examples/jsm/loaders/FontLoader.js";
import { assemble } from "./assemble";
import { measurePage, PIXELS_PER_UNIT } from "./core/units";
import { createStudio, createSun } from "./lighting";
import { createMediaLibrary } from "./media";
import { createQuality } from "./quality";
import { loadSurface } from "./core/surface";
import type { View } from "./core/part";
import { skipEvenShadows } from "./core/softShadows";
import { createStage, type Stage } from "./stage";
import { createWall } from "./wall";

const FIELD_OF_VIEW = 30;
const LONGEST_STEP = 0.25;
const GLIDE = 7;
const LEAN = { x: 0.22, y: 0.14 };
const SHADOW_PACE = 1 / 20;
const NEAR_ENOUGH = 0.002;

export async function createMachine(canvas: HTMLCanvasElement, still: boolean) {
  const touch = matchMedia("(pointer: coarse)").matches;
  skipEvenShadows();
  const renderer = new WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  renderer.toneMapping = NeutralToneMapping;
  renderer.toneMappingExposure = 1.02;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate = false;

  const quality = createQuality(renderer, touch);
  const scene = new Scene();
  scene.environment = createStudio(renderer);
  scene.environmentIntensity = 0.8;
  const camera = new PerspectiveCamera(FIELD_OF_VIEW, 1, 1, 80);
  const sun = createSun();
  scene.add(sun.rig);

  const font = await new FontLoader().loadAsync("/fonts/letters.json");
  const library = createMediaLibrary(renderer);

  const pointer = { x: 0, y: 0 };
  const lean = { x: 0, y: 0 };
  let stage: Stage | null = null;
  let machine = new Group();
  let travel = 0;
  let previous = 0;
  let frame = 0;
  let running = false;
  let shaded = 0;
  let resting = false;
  let calibrated = false;
  const size = { width: 1, height: 1, page: 1 };

  const dismantle = () => {
    machine.traverse((object) => {
      if (object instanceof Mesh) object.geometry.dispose();
    });
    scene.remove(machine);
    machine = new Group();
    stage = null;
  };

  const look = (): View => {
    const height = innerHeight / PIXELS_PER_UNIT;
    const center = -scrollY / PIXELS_PER_UNIT - height / 2;
    const ended = scrollY + innerHeight >= size.page - 4;
    canvas.style.transform = `translate3d(0, ${scrollY + (innerHeight - size.height) / 2}px, 0)`;
    camera.position.set(lean.x, center + lean.y, camera.position.z);
    camera.lookAt(0, center, 0);
    return { travel, center, height, reach: size.height / PIXELS_PER_UNIT / 2 + 0.6, ended };
  };

  const advance = (step: number) => {
    const ease = 1 - Math.exp(-GLIDE * step);
    const away = scrollY / PIXELS_PER_UNIT - travel;
    travel += away * ease;
    lean.x += (pointer.x * LEAN.x - lean.x) * ease;
    lean.y += (pointer.y * LEAN.y - lean.y) * ease;
    const leaning = Math.abs(pointer.x * LEAN.x - lean.x) + Math.abs(pointer.y * LEAN.y - lean.y);
    const view = look();
    const { busy, lively } = stage?.update(view, step) ?? { busy: false, lively: false };
    const moving = busy || Math.abs(away) + leaning > NEAR_ENOUGH;
    shaded += step;
    const outgrown = sun.follow(view.center);
    if (outgrown || !(moving || lively) || shaded >= SHADOW_PACE) {
      renderer.shadowMap.needsUpdate = true;
      shaded = 0;
    }
    renderer.render(scene, camera);
    return { moving, lively };
  };

  const tick = (time: number) => {
    const elapsed = Math.max(time - previous, 0) / 1000;
    if (elapsed < quality.pace(resting)) {
      frame = requestAnimationFrame(tick);
      return;
    }
    previous = time;
    const { moving, lively } = advance(Math.min(elapsed, LONGEST_STEP));
    if (!resting && quality.judge(elapsed)) resize();
    resting = lively && !moving;
    frame = running && (moving || lively) ? requestAnimationFrame(tick) : 0;
  };

  const wake = () => {
    resting = false;
    if (!stage || frame || !running) return;
    previous = performance.now();
    frame = requestAnimationFrame(tick);
  };

  const resize = () => {
    size.width = canvas.clientWidth;
    size.height = canvas.clientHeight;
    size.page = document.documentElement.scrollHeight;
    renderer.setPixelRatio(quality.ratio);
    renderer.setSize(size.width, size.height, false);
    const distance = innerHeight / PIXELS_PER_UNIT / 2 / Math.tan(MathUtils.degToRad(FIELD_OF_VIEW / 2));
    camera.fov = MathUtils.radToDeg(2 * Math.atan(size.height / PIXELS_PER_UNIT / 2 / distance));
    camera.aspect = size.width / size.height;
    camera.position.z = distance;
    camera.updateProjectionMatrix();
    sun.cover(size.width / PIXELS_PER_UNIT, size.height / PIXELS_PER_UNIT);
  };

  const build = (resuming: boolean) => {
    dismantle();
    const page = measurePage();
    if (!page.rooms.length) return;
    stage = createStage(assemble(page, { font, media: library.media }), still);
    const rooms = page.rooms.map((room, index) =>
      createWall(room, page.width, index === page.rooms.length - 1),
    );
    machine.add(...rooms, stage.group);
    scene.add(machine);
    travel = scrollY / PIXELS_PER_UNIT;
    resize();
    if (resuming || still) stage.resume(look());
    if (running) wake();
  };

  const upload = () => {
    const culled: Object3D[] = [];
    machine.traverse((object) => {
      if (object.frustumCulled) culled.push(object);
      object.frustumCulled = false;
    });
    stage?.unveil();
    renderer.shadowMap.needsUpdate = true;
    renderer.render(scene, camera);
    culled.forEach((object) => (object.frustumCulled = true));
  };

  const calibrate = () => {
    if (calibrated) return;
    calibrated = true;
    stage?.update(look(), 0);
    quality.calibrate(() => {
      renderer.shadowMap.needsUpdate = true;
      renderer.render(scene, camera);
    });
    resize();
  };

  return {
    build,
    wake,
    follow({ clientX, clientY, pointerType }: PointerEvent) {
      if (still || pointerType !== "mouse") return;
      pointer.x = (clientX / innerWidth) * 2 - 1;
      pointer.y = 1 - (clientY / innerHeight) * 2;
      wake();
    },
    async prepare(onStep?: (share: number) => void) {
      const { rooms } = measurePage();
      const surfaces = rooms.map(({ color }) => loadSurface(color));
      await Promise.all([library.load(rooms.flatMap(({ fixtures }) => fixtures), onStep), ...surfaces]);
    },
    async warm() {
      await renderer.compileAsync(scene, camera);
      upload();
      calibrate();
    },
    start() {
      running = true;
      wake();
    },
    stop() {
      running = false;
      cancelAnimationFrame(frame);
      frame = 0;
    },
    dispose() {
      cancelAnimationFrame(frame);
      dismantle();
      renderer.dispose();
    },
  };
}

export type Machine = Awaited<ReturnType<typeof createMachine>>;
