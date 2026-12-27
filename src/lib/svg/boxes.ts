import type { Box } from "@/types/geometry";
import type { Stroke } from "@/types/ink";
import type { Glyph } from "@/types/lettering";

const around = (boxes: Box[]): Box =>
  boxes.reduce((a, b) => ({
    left: Math.min(a.left, b.left),
    top: Math.min(a.top, b.top),
    right: Math.max(a.right, b.right),
    bottom: Math.max(a.bottom, b.bottom),
  }));

export const boxOfStrokes = (strokes: Stroke[]): Box =>
  around(strokes.flatMap((s) => s.points.map(({ x, y }) => ({ left: x, top: y, right: x, bottom: y }))));

export const boxOfLetters = (glyphs: Glyph[]): Box => around(glyphs.map((g) => g.box));
