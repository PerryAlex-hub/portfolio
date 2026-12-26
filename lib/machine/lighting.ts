import {
  BackSide,
  CanvasTexture,
  Color,
  DirectionalLight,
  Group,
  HemisphereLight,
  Mesh,
  MeshBasicMaterial,
  PlaneGeometry,
  PMREMGenerator,
  Scene,
  SphereGeometry,
  SRGBColorSpace,
  type WebGLRenderer,
} from "three";

type Softbox = {
  size: [number, number];
  position: [number, number, number];
  power: number;
};

const HORIZON: [number, string][] = [
  [0, "#ffffff"],
  [0.28, "#f4f4f2"],
  [0.46, "#b9bbbd"],
  [0.52, "#4a4d51"],
  [0.62, "#2b2c2e"],
  [0.8, "#77726b"],
  [1, "#8f887e"],
];
const SKY_POWER = 1.7;
const SOFTBOXES: Softbox[] = [
  { size: [9, 3], position: [-4, 8, 6], power: 9 },
  { size: [1.2, 12], position: [10, 2, 3], power: 5 },
];

function drawHorizon() {
  const canvas = document.createElement("canvas");
  canvas.width = 4;
  canvas.height = 512;
  const context = canvas.getContext("2d");
  if (context) {
    const gradient = context.createLinearGradient(0, 0, 0, canvas.height);
    HORIZON.forEach(([stop, color]) => gradient.addColorStop(stop, color));
    context.fillStyle = gradient;
    context.fillRect(0, 0, canvas.width, canvas.height);
  }
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  return texture;
}

export function createStudio(renderer: WebGLRenderer) {
  const studio = new Scene();
  const sky = new MeshBasicMaterial({
    map: drawHorizon(),
    color: new Color("#ffffff").multiplyScalar(SKY_POWER),
    side: BackSide,
  });
  studio.add(new Mesh(new SphereGeometry(16, 48, 32), sky));
  SOFTBOXES.forEach(({ size, position, power }) => {
    const box = new Mesh(
      new PlaneGeometry(...size),
      new MeshBasicMaterial({ color: new Color("#ffffff").multiplyScalar(power), side: 2 }),
    );
    box.position.set(...position);
    box.lookAt(0, 0, 0);
    studio.add(box);
  });
  const generator = new PMREMGenerator(renderer);
  const { texture } = generator.fromScene(studio, 0.018);
  generator.dispose();
  return texture;
}

export function createSun(resolution: number) {
  const rig = new Group();
  const sun = new DirectionalLight("#fffaf2", 2.1);
  sun.position.set(-5, 8, 12);
  sun.castShadow = true;
  sun.shadow.mapSize.set(resolution, resolution);
  sun.shadow.radius = 7;
  sun.shadow.intensity = 0.72;
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.02;
  rig.add(sun, sun.target, new HemisphereLight("#ffffff", "#9b9893", 0.7));
  return {
    rig,
    cover(width: number, height: number) {
      const frame = sun.shadow.camera;
      const reach = Math.max(width, height) / 2 + 1.5;
      Object.assign(frame, { left: -reach, right: reach, top: reach, bottom: -reach, near: 1, far: 40 });
      frame.updateProjectionMatrix();
    },
  };
}
