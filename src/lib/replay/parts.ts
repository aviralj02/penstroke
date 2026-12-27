import { trace } from "@/lib/trace/trace";
import type { Glyph } from "@/types/lettering";
import type { Part } from "@/types/trace";

const traced = new WeakMap<Glyph, Part[]>();
export const inkOf = (part: Part) => part.strokes.reduce((sum, s) => sum + s.length, 0);

export function partsOf(glyph: Glyph) {
  let parts = traced.get(glyph);
  if (!parts) {
    parts = trace(glyph.commands, glyph.size);
    parts.sort((a, b) => inkOf(b) - inkOf(a));
    traced.set(glyph, parts);
  }
  return parts;
}
