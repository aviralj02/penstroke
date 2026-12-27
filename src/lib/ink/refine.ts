import { blur } from "@/lib/blur";
import type { InkPoint } from "@/types/ink";

const STEP = 1.5;
const REACH = 8;

function resample(line: InkPoint[]): InkPoint[] {
  const result = [line[0]];
  let walked = 0;
  for (let i = 1; i < line.length; i++) {
    const a = line[i - 1];
    const b = line[i];
    const gap = Math.hypot(b.x - a.x, b.y - a.y);
    for (let at = STEP - walked; at < gap; at += STEP) {
      const k = at / gap;
      result.push({
        x: a.x + (b.x - a.x) * k,
        y: a.y + (b.y - a.y) * k,
        pressure: a.pressure + (b.pressure - a.pressure) * k,
        t: a.t + (b.t - a.t) * k,
      });
    }
    walked = (walked + gap) % STEP;
  }
  result.push(line[line.length - 1]);
  return result;
}

function steady(values: number[], sigma: number): number[] {
  const once = blur(values, sigma);
  const twice = blur(once, sigma);
  return once.map((v, i) => 2 * v - twice[i]);
}

function cornersOf(line: InkPoint[]): number[] {
  const reach = 4;
  const turn = line.map((p, i) => {
    const a = line[i - reach];
    const b = line[i + reach];
    if (!a || !b) return 1;
    const before = Math.hypot(p.x - a.x, p.y - a.y) || 1;
    const after = Math.hypot(b.x - p.x, b.y - p.y) || 1;
    return ((p.x - a.x) * (b.x - p.x) + (p.y - a.y) * (b.y - p.y)) / (before * after);
  });
  return turn.flatMap((value, i) =>
    value < -0.5 && turn.slice(Math.max(i - reach, 0), i).every((v) => v > value) &&
    turn.slice(i + 1, i + reach + 1).every((v) => v >= value)
      ? [i]
      : [],
  );
}

export function refine(source: InkPoint[], amount: number, pen: boolean): InkPoint[] {
  const line = resample(source);
  if (line.length < 6) return source;
  const last = line.length - 1;

  const x: number[] = [];
  const y: number[] = [];
  const stops = [0, ...cornersOf(line), last];
  for (let s = 1; s < stops.length; s++) {
    const run = line.slice(stops[s - 1], stops[s] + 1);
    const sigma = Math.max(Math.min((REACH * amount) / STEP, run.length / 8), 0.1);
    const skip = s > 1 ? 1 : 0;
    x.push(...steady(run.map((p) => p.x), sigma).slice(skip));
    y.push(...steady(run.map((p) => p.y), sigma).slice(skip));
  }

  const weight = blur(
    line.map((p, i) => {
      if (pen) return p.pressure;
      const a = Math.max(i - 1, 0);
      const b = Math.min(i + 1, last);
      const down = (y[b] - y[a]) / (Math.hypot(x[b] - x[a], y[b] - y[a]) || 1);
      const nib = 0.2 + 0.6 * Math.max(down, 0);
      return p.pressure + (nib - p.pressure) * 0.75;
    }),
    5,
  );
  const taper = Math.min(16 / STEP, last / 3);
  return line.map((p, i) => {
    const near = Math.min(Math.min(i, last - i) / taper, 1);
    const ends = 0.2 + 0.8 * near * (2 - near);
    return { x: x[i], y: y[i], t: p.t, pressure: weight[i] * ends };
  });
}
