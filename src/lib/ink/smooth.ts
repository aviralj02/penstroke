import type { InkPoint } from "@/types/ink";

const PASSES = 3;
const MAX_GAP = 2;

function curve(line: InkPoint[]): InkPoint[] {
  const heading = (i: number) => {
    const p = line[i];
    const a = line[i - 1] ?? p;
    const b = line[i + 1] ?? p;
    const before = (p.x - a.x) ** 2 + (p.y - a.y) ** 2 || 1;
    const after = (b.x - p.x) ** 2 + (b.y - p.y) ** 2 || 1;
    const x = (p.x - a.x) / before + (b.x - p.x) / after;
    const y = (p.y - a.y) / before + (b.y - p.y) / after;
    const length = Math.hypot(x, y) || 1;
    return [x / length, y / length];
  };
  const result = [line[0]];
  for (let i = 1; i < line.length; i++) {
    const a = line[i - 1];
    const b = line[i];
    const gap = Math.hypot(b.x - a.x, b.y - a.y);
    const steps = Math.ceil(gap / MAX_GAP);
    const [ax, ay] = heading(i - 1);
    const [bx, by] = heading(i);
    for (let step = 1; step < steps; step++) {
      const k = step / steps;
      const toB = k * k * (3 - 2 * k);
      const outA = k * (1 - k) * (1 - k) * gap;
      const outB = -k * k * (1 - k) * gap;
      result.push({
        x: a.x + (b.x - a.x) * toB + ax * outA + bx * outB,
        y: a.y + (b.y - a.y) * toB + ay * outA + by * outB,
        pressure: a.pressure + (b.pressure - a.pressure) * k,
        t: a.t + (b.t - a.t) * k,
      });
    }
    result.push(b);
  }
  return result;
}

export function smooth(points: InkPoint[]): InkPoint[] {
  let line = points;
  for (let pass = 0; pass < PASSES; pass++) {
    const from = line;
    line = from.map((p, i) => {
      const a = from[i - 1];
      const b = from[i + 1];
      if (!a || !b) return p;
      return { ...p, x: (a.x + 2 * p.x + b.x) / 4, y: (a.y + 2 * p.y + b.y) / 4 };
    });
  }
  return curve(line);
}
