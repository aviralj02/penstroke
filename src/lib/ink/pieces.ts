import type { InkLine, Piece, StrokeShape } from "@/types/ink";
import { keepInside } from "./bounds";
import { refine } from "./refine";
import { smooth } from "./smooth";

const SIZE = 3.4;
const THINNING = 0.75;
const round = (n: number) => Math.round(n * 10) / 10;
const inkWidth = (pressure: number) => SIZE * (1 - THINNING * (1 - 2 * pressure));

export function split(line: InkLine, step = 0.2): Piece[] {
  const pieces: Piece[] = [];
  let start = 0;
  for (let i = 1; i < line.length; i++) {
    const a = line[start];
    const b = line[i];
    if (i < line.length - 1 && Math.abs(b.width - a.width) < step && b.t - a.t < 40) continue;
    pieces.push({
      d: `M${line.slice(start, i + 1).map((p) => `${round(p.x)} ${round(p.y)}`).join("L")}`,
      width: round((a.width + b.width) / 2),
      from: a.t,
      time: b.t - a.t,
    });
    start = i;
  }
  return pieces;
}

export function piecesOf({ points, pen }: StrokeShape, amount = 1): Piece[] {
  const line = refine(smooth(points), amount, pen);
  if (line.length === 1) {
    const [{ x, y, pressure }] = line;
    return [{ d: `M${round(x)} ${round(y)}h.1`, width: round(inkWidth(pressure) * 1.3), from: 0, time: 1 }];
  }
  return split(line.map(({ x, y, t, pressure }) => ({ ...keepInside(x, y), t, width: inkWidth(pressure) })));
}
