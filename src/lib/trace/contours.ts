import type { PathCommand } from "opentype.js";
import type { Contour } from "@/types/trace";

export function contoursOf(commands: PathCommand[]) {
  const contours: Contour[] = [];
  const n = (value: number) => Math.round(value * 100) / 100;
  for (const c of commands) {
    if (c.type === "M") {
      contours.push({ d: `M${n(c.x)} ${n(c.y)}`, points: [[c.x, c.y]] });
      continue;
    }
    const contour = contours[contours.length - 1];
    if (c.type === "Z") {
      contour.d += "Z";
      continue;
    }
    const [x, y] = contour.points[contour.points.length - 1];
    if (c.type === "L") contour.d += `L${n(c.x)} ${n(c.y)}`;
    if (c.type === "Q") contour.d += `Q${n(c.x1)} ${n(c.y1)} ${n(c.x)} ${n(c.y)}`;
    if (c.type === "C") contour.d += `C${n(c.x1)} ${n(c.y1)} ${n(c.x2)} ${n(c.y2)} ${n(c.x)} ${n(c.y)}`;
    const steps = c.type === "L" ? 1 : 10;
    for (let i = 1; i <= steps; i++) {
      const k = i / steps;
      const u = 1 - k;
      if (c.type === "L") contour.points.push([c.x, c.y]);
      else if (c.type === "Q")
        contour.points.push([
          u * u * x + 2 * u * k * c.x1 + k * k * c.x,
          u * u * y + 2 * u * k * c.y1 + k * k * c.y,
        ]);
      else
        contour.points.push([
          u ** 3 * x + 3 * u * u * k * c.x1 + 3 * u * k * k * c.x2 + k ** 3 * c.x,
          u ** 3 * y + 3 * u * u * k * c.y1 + 3 * u * k * k * c.y2 + k ** 3 * c.y,
        ]);
    }
  }
  return contours;
}
