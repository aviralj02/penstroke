import type { PathCommand } from "opentype.js";
import type { Part, Point, Step, TracePoint } from "@/types/trace";
import { contoursOf } from "./contours";
import { EM } from "./geometry";
import { graphOf } from "./graph";
import { depthOf, fill, labelsOf, thin } from "./raster";
import { inOrder, routeOf } from "./route";

export function trace(commands: PathCommand[], size: number): Part[] {
  const contours = contoursOf(commands);
  const scale = EM / size;
  const xs = contours.flatMap((c) => c.points.map((p) => p[0]));
  const ys = contours.flatMap((c) => c.points.map((p) => p[1]));
  const left = Math.min(...xs) - 3 / scale;
  const top = Math.min(...ys) - 3 / scale;
  const width = Math.ceil((Math.max(...xs) - left) * scale) + 4;
  const height = Math.ceil((Math.max(...ys) - top) * scale) + 4;
  const polygons = contours.map((c) => c.points.map(([x, y]): Point => [(x - left) * scale, (y - top) * scale]));

  const filled = fill(polygons, width, height);
  const depth = depthOf(filled, width, height);
  const { grid, ring, ink } = thin(filled, width);
  const { labels, count } = labelsOf(filled, ring);

  const owners = polygons.map((polygon) => {
    for (const [x, y] of polygon) {
      const i = Math.floor(y) * width + Math.floor(x);
      const label = labels[i] || ring.map((o) => labels[i + o]).find(Boolean);
      if (label) return label;
    }
    return 0;
  });

  const parts: Part[] = [];
  for (let label = 1; label <= count; label++) {
    const own = ink.filter((i) => labels[i] === label);
    if (!own.length) continue;
    const graph = graphOf(own, grid, ring, width, depth);
    const widthAt = ([x, y]: Point) => Math.max(depth[Math.round(y) * width + Math.round(x)] * 2 - 1, 1);
    const place = ([x, y]: Point, up: boolean): TracePoint => ({
      x: (x + 0.5) / scale + left,
      y: (y + 0.5) / scale + top,
      width: widthAt([x, y]) / scale,
      up,
    });
    const lineOf = (step: Step) => {
      const { line } = graph.edges[step >> 1];
      return step & 1 ? [...line].reverse() : line;
    };
    const planned: Step[][] = [];
    for (const { step, lift } of routeOf(graph)) {
      if (lift) planned.push([step]);
      else planned[planned.length - 1].push(step);
    }
    const written = new Set<number>();
    const strokes = inOrder(planned, lineOf).map((steps) =>
      steps.flatMap((step, i) => {
        const again = written.has(step >> 1);
        written.add(step >> 1);
        return lineOf(step).slice(i ? 1 : 0).map((p) => place(p, again));
      }),
    );
    const base = Math.max(...strokes.flat().map((p) => p.y));
    const rise = base - Math.min(...strokes.flat().map((p) => p.y));
    const isBar = (s: TracePoint[]) => {
      const spread = (values: number[]) => Math.max(...values) - Math.min(...values);
      return (
        s.length < own.length / 2 &&
        spread(s.map((p) => p.x)) > 2 * spread(s.map((p) => p.y)) &&
        Math.max(...s.map((p) => p.y)) < base - rise * 0.15
      );
    };
    if (!strokes.length) strokes.push([place(graph.nodes[0].at, false)]);
    parts.push({
      d: contours.filter((_, i) => owners[i] === label).map((c) => c.d).join(""),
      strokes: strokes.filter((s) => !isBar(s)),
      bars: strokes.filter(isBar),
    });
  }
  return parts;
}
