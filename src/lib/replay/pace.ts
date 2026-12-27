import { blur } from "@/lib/blur";
import type { InkLine } from "@/types/ink";
import type { TimedStroke } from "@/types/replay";
import type { TracePoint } from "@/types/trace";

const PACE = 1.9;
const EASY_RADIUS = 8;
const RAMP = 7;

export function timed(points: TracePoint[]): TimedStroke {
  if (points.length < 3) {
    const [{ x, y, width }] = points;
    return { runs: [[{ x, y, width, t: 0 }, { x: x + 0.1, y, width, t: 90 }]], duration: 90 };
  }
  const x = blur(points.map((p) => p.x), 2.5);
  const y = blur(points.map((p) => p.y), 2.5);
  const width = blur(points.map((p) => p.width), 4);
  const last = points.length - 1;
  const along = [0];
  for (let i = 1; i <= last; i++) along.push(along[i - 1] + Math.hypot(x[i] - x[i - 1], y[i] - y[i - 1]));
  const length = along[last];

  const ease = blur(
    points.map((_, i) => {
      const a = Math.max(i - 10, 0);
      const b = Math.min(i + 10, last);
      const turn = Math.atan2(y[b] - y[i], x[b] - x[i]) - Math.atan2(y[i] - y[a], x[i] - x[a]);
      const bend = Math.abs(Math.atan2(Math.sin(turn), Math.cos(turn)));
      const radius = (along[b] - along[a]) / 2 / Math.max(bend, 0.01);
      return Math.min(Math.max(Math.cbrt(radius / EASY_RADIUS), 0.5), 1.4);
    }),
    8,
  );
  const speedAt = (i: number) => {
    const end = Math.min(Math.min(along[i], length - along[i]) / Math.min(RAMP, length / 3), 1);
    return ease[i] * (0.5 + 0.5 * end * (2 - end)) * (points[i].up ? 4 : 1);
  };

  const runs: InkLine[] = [];
  let run: InkLine | null = null;
  let t = 0;
  let from = 0;
  for (let i = 0; i <= last; i += i + 4 < last ? 4 : Math.max(last - i, 1)) {
    t += ((along[i] - along[from]) * PACE) / speedAt(i);
    if (points[i].up) run = null;
    else {
      if (!run) {
        run = [];
        runs.push(run);
        if (i > 0) run.push({ x: x[from], y: y[from], width: width[from], t });
      }
      run.push({ x: x[i], y: y[i], width: width[i], t });
    }
    from = i;
  }
  return { runs, duration: t };
}
