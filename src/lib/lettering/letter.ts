import type { Font } from "opentype.js";
import { PAGE } from "@/constants/page";
import type { Glyph, Hand, Lettering } from "@/types/lettering";

const MAX_WIDTH = PAGE.width - 72;
const MAX_HEIGHT = PAGE.height - 32;
const JOINED = { features: { liga: true } };

export function letter(font: Font, hand: Hand, text: string): Lettering {
  const options = hand.id === "great-vibes" ? JOINED : undefined;
  const widthAt = (size: number) => font.getAdvanceWidth(known, size, options);
  const missing = Array.from(text).find((c) => !font.hasChar(c));
  const known = Array.from(text).filter((c) => font.hasChar(c)).join("");
  const { y1: top, y2: bottom } = font.getPath(known, 0, 0, hand.size, options).getBoundingBox();
  const fit = Math.min(1, MAX_WIDTH / (widthAt(hand.size) || 1), MAX_HEIGHT / (bottom - top || 1));
  const size = hand.size * fit;
  const start = (PAGE.width - widthAt(size)) / 2;
  const margin = (PAGE.height - MAX_HEIGHT) / 2;
  const line = Math.max(Math.min(PAGE.line, PAGE.height - margin - bottom * fit), margin - top * fit);
  let word = 0;
  const glyphs: Glyph[] = font.getPaths(known, start, line, size, options).flatMap((path) => {
    if (!path.commands.length) {
      word++;
      return [];
    }
    const { x1, y1, x2, y2 } = path.getBoundingBox();
    const box = { left: x1, top: y1, right: x2, bottom: y2 };
    return [{ d: path.toPathData(2), box, commands: path.commands, size, word }];
  });
  const caretAt = (index: number) => {
    const before = Array.from(text.slice(0, index)).filter((c) => font.hasChar(c)).join("");
    if (!before) return Math.min(start, glyphs[0]?.box.left ?? start) - 4;
    const x = start + font.getAdvanceWidth(before, size, options);
    return before === known ? Math.max(x, glyphs[glyphs.length - 1]?.box.right ?? x) + 4 : x;
  };
  return { glyphs, size, missing, line, caretAt };
}
