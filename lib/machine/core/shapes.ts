import {
  CatmullRomCurve3,
  CylinderGeometry,
  ExtrudeGeometry,
  Group,
  Mesh,
  Shape,
  ShapeGeometry,
  SphereGeometry,
  TubeGeometry,
  Vector3,
  type BufferGeometry,
  type Material,
  type Object3D,
} from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

export function solid(geometry: BufferGeometry, material: Material) {
  const mesh = new Mesh(geometry, material);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

export function roundedShape(width: number, height: number, radius: number) {
  const x = width / 2;
  const y = height / 2;
  const shape = new Shape();
  shape.moveTo(-x + radius, -y);
  shape.lineTo(x - radius, -y);
  shape.absarc(x - radius, -y + radius, radius, -Math.PI / 2, 0, false);
  shape.lineTo(x, y - radius);
  shape.absarc(x - radius, y - radius, radius, 0, Math.PI / 2, false);
  shape.lineTo(-x + radius, y);
  shape.absarc(-x + radius, y - radius, radius, Math.PI / 2, Math.PI, false);
  shape.lineTo(-x, -y + radius);
  shape.absarc(-x + radius, -y + radius, radius, Math.PI, Math.PI * 1.5, false);
  return shape;
}

export function extrude(shape: Shape | Shape[], depth: number, bevel: number) {
  return new ExtrudeGeometry(shape, {
    depth: Math.max(depth - bevel * 2, depth * 0.2),
    bevelEnabled: true,
    bevelSize: bevel,
    bevelThickness: bevel,
    bevelOffset: -bevel,
    bevelSegments: 2,
    curveSegments: 14,
  }).translate(0, 0, bevel);
}

export function block(
  width: number,
  height: number,
  depth: number,
  radius: number,
  material: Material,
) {
  const bevel = Math.min(radius, depth / 3, 0.035);
  return solid(extrude(roundedShape(width, height, radius), depth, bevel), material);
}

export function sheet(width: number, height: number, radius: number, material: Material) {
  const geometry = new ShapeGeometry(roundedShape(width, height, radius), 14);
  const positions = geometry.getAttribute("position");
  const uvs = geometry.getAttribute("uv");
  for (let index = 0; index < positions.count; index += 1) {
    uvs.setXY(index, positions.getX(index) / width + 0.5, positions.getY(index) / height + 0.5);
  }
  return new Mesh(geometry, material);
}

export function ball(radius: number, material: Material) {
  return solid(new SphereGeometry(radius, 36, 24), material);
}

export function disc(radius: number, depth: number, material: Material, segments = 48) {
  const geometry = new CylinderGeometry(radius, radius, depth, segments);
  return solid(geometry.rotateX(Math.PI / 2).translate(0, 0, depth / 2), material);
}

export function wire(points: Vector3[], radius: number, material: Material) {
  const curve = new CatmullRomCurve3(points);
  return solid(new TubeGeometry(curve, Math.max(points.length * 2, 8), radius, 14), material);
}

export function groupOf(...children: Object3D[]) {
  const group = new Group();
  group.add(...children);
  return group;
}

function indexed(geometry: BufferGeometry) {
  if (!geometry.index) geometry.setIndex(Array.from({ length: geometry.getAttribute("position").count }, (_, index) => index));
  return geometry;
}

export function fuse(...children: Object3D[]) {
  const source = groupOf(...children);
  source.updateMatrixWorld(true);
  const batches = new Map<Material, BufferGeometry[]>();
  source.traverse((object) => {
    if (!(object instanceof Mesh)) return;
    const placed = indexed(object.geometry).applyMatrix4(object.matrixWorld);
    batches.set(object.material, [...(batches.get(object.material) ?? []), placed]);
  });
  return groupOf(...[...batches].map(([material, geometries]) => solid(mergeGeometries(geometries), material)));
}
