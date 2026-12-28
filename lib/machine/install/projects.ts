import type { Contraption, Installer, Part, Station } from "../core/part";
import { loopAt } from "../core/route";
import type { Point } from "../core/Thread";
import { createAperture } from "../parts/aperture";
import { createBooks } from "../parts/books";
import { createCabinet } from "../parts/cabinet";
import { createColumns } from "../parts/columns";
import { createDisplay, createShelf, DISPLAY, displayScale, displayTop } from "../parts/display";
import { createEscapement } from "../parts/escapement";
import { createGauge } from "../parts/gauge";
import { createHotline } from "../parts/hotline";
import { createKeyboard } from "../parts/keyboard";
import { createLens } from "../parts/lens";
import { createPanels } from "../parts/panels";
import { createPulley } from "../parts/pulley";
import { createRings } from "../parts/rings";
import { createSeismograph } from "../parts/seismograph";
import { createSwitcher } from "../parts/switcher";
import { createTypewriter } from "../parts/typewriter";
import { createWaveform } from "../parts/waveform";

const CONTRAPTIONS: Record<string, (station: Station) => Contraption> = {
  qademy: createBooks,
  evexai: createWaveform,
  tandem: createKeyboard,
  vitalscan: createGauge,
  speak2page: createTypewriter,
  "lagos-command-centre": createHotline,
  "lsccc-inventory": createCabinet,
  canpart: createPanels,
  pulseagent: createColumns,
  quakebase: createSeismograph,
  refound: createLens,
  sniply: createAperture,
  slipway: createRings,
  llmix: createSwitcher,
  reqwall: createEscapement,
};

const COILS = [1, 3, 2];
const PULLEY = 0.24;
const LOOP = { radius: 0.5, clearance: 3 };

function defaultPath({ slot, scale }: Station, level: number): Point[] {
  return [-2.6, 0, 2.6].map((x): Point => [slot.x + x * scale, level]);
}

export const installProjects: Installer = ({ thread, font, media, edge, portrait }, fixtures) =>
  fixtures.flatMap((slot, index) => {
    const scale = displayScale(slot);
    const station = { thread, slot, scale, font };
    const top = slot.y + slot.height / 2;
    const under = slot.y + (DISPLAY.center - DISPLAY.height / 2 - 0.36) * scale;
    const entry = slot.x - 2.78 * scale;
    const exit = slot.x + 2.86 * scale;
    const from = Math.sign(thread.x) || 1;
    const band = portrait ? top + 0.12 : top + 0.5;

    if (portrait) thread.to([edge, band + 0.6], [edge - 0.12, band + 0.16], [edge - 0.45, band]);
    const middle = (thread.x + entry) / 2;
    const direction = Math.sign(entry - thread.x) || -from;
    const travels = Math.abs(entry - thread.x) > LOOP.clearance;
    if (travels) {
      if (!portrait) thread.to([thread.x + direction * 0.4, band + 0.1]);
      thread.to(...loopAt(middle, band - 0.12, LOOP.radius * Math.min(scale, 1), direction, thread.depth, COILS[index % COILS.length]));
    }

    const contraption = CONTRAPTIONS[slot.name](station);
    const path = contraption.path ?? defaultPath(station, displayTop(station) + 0.5 * scale);
    const [[, level]] = path;
    const seen = thread.touch(slot.x, level);
    if (travels) thread.to([entry + 0.3 * scale, band - 0.08]);
    thread.to(
      [entry - 0.12 * scale, band - 0.5 * scale],
      [entry - 0.12 * scale, level + 0.42 * scale],
      ...path,
    );

    const last = path[path.length - 1][1];
    const wheel: [number, number] = [exit - PULLEY * 0.75 * scale, last - PULLEY * scale];
    thread.to(
      [wheel[0], last],
      [wheel[0] + PULLEY * 0.71 * scale, last - PULLEY * 0.29 * scale],
      [wheel[0] + PULLEY * scale, wheel[1]],
      [wheel[0] + PULLEY * scale, wheel[1] - 0.9 * scale],
      [wheel[0] + PULLEY * scale, under + 0.6 * scale],
    );
    if (portrait) thread.to([edge, under - 0.1], [edge, under - 0.8]);
    else thread.to([wheel[0] + PULLEY * scale - Math.sign(slot.x) * 0.12 * scale, under + 0.12 * scale]);

    contraption.group.add(createShelf(station));
    const parts: Part[] = [{ ...contraption, lively: true }, createPulley(...wheel, PULLEY * 0.94 * scale, thread.depth)];
    const picture = media.get(`project/${slot.name}`);
    if (!picture) return parts;
    const y = slot.y + DISPLAY.center * scale;
    return [...parts, createDisplay({ thread, x: slot.x, y, scale, mark: seen }, picture)];
  });
