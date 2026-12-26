import { CanvasTexture, MeshStandardMaterial, SRGBColorSpace } from "three";
import { sheet } from "./shapes";

const RESOLUTION = 160;

export function label(text: string, color: string, width: number, height: number) {
  const canvas = document.createElement("canvas");
  canvas.height = RESOLUTION;
  canvas.width = Math.round((RESOLUTION * width) / height);
  const context = canvas.getContext("2d");
  if (context) {
    const family = getComputedStyle(document.body).fontFamily;
    context.font = `600 ${RESOLUTION * 0.72}px ${family}`;
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.fillStyle = color;
    context.fillText(text, canvas.width / 2, canvas.height * 0.53, canvas.width * 0.92);
  }
  const map = new CanvasTexture(canvas);
  map.colorSpace = SRGBColorSpace;
  map.anisotropy = 8;
  return sheet(width, height, 0.001, new MeshStandardMaterial({ map, transparent: true, roughness: 0.5 }));
}
