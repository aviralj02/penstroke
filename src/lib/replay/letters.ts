import { split } from "@/lib/ink/pieces";
import type { Position } from "@/types/geometry";
import type { Glyph } from "@/types/lettering";
import type { LetterShape, Replay } from "@/types/replay";
import type { TracePoint } from "@/types/trace";
import { drawingCss, drawn, PEN, timing } from "./markup";
import { timed } from "./pace";
import { inkOf, partsOf } from "./parts";

const SPILL = 2.4;
const SETTLE_MS = 120;

export function replayLetters(glyphs: Glyph[], color: string, id: string): Replay {
  let clock = 0;
  let pen: Position | null = null;
  const shapes: LetterShape[] = [];

  function write(shape: LetterShape, strokes: TracePoint[][]) {
    for (const stroke of strokes) {
      const start = stroke[0];
      if (pen) {
        const gap = Math.hypot(start.x - pen.x, start.y - pen.y);
        clock += gap < 30 ? gap : Math.min(40 + gap * 0.8, 180);
      }
      const { runs, duration } = timed(stroke);
      const wide = runs.flatMap((run) => split(run.map((p) => ({ ...p, width: p.width + SPILL })), 0.6));
      shape.pieces.push(drawn(wide, clock));
      clock += duration;
      shape.done = clock;
      pen = stroke[stroke.length - 1];
    }
  }

  let word: Glyph[] = [];
  glyphs.forEach((glyph, i) => {
    word.push(glyph);
    if (glyphs[i + 1]?.word === glyph.word) return;
    const later: (() => void)[] = [];
    word.forEach((letter, n) =>
      partsOf(letter).forEach((part, _, [body]) => {
        const shape: LetterShape = { d: part.d, pieces: [], done: 0 };
        shapes.push(shape);
        if (inkOf(part) < inkOf(body) / 4) later.push(() => write(shape, [...part.strokes, ...part.bars]));
        else {
          write(shape, part.strokes);
          if (n === 0) write(shape, part.bars);
          else if (part.bars.length) later.push(() => write(shape, part.bars));
        }
      }),
    );
    later.forEach((finish) => finish());
    word = [];
  });

  const css =
    drawingCss(id) +
    `@keyframes ${id}-ink{from,to{opacity:1}}.${id}-ink path{animation:${id}-ink linear}` +
    `@keyframes ${id}-set{from{opacity:0}}.${id}-set path{animation:${id}-set linear backwards}`;
  const lines = (line: (shape: LetterShape, i: number) => string) => shapes.map(line).join("\n");
  return {
    markup:
      `<style>${css}</style>\n<defs>\n` +
      lines(({ pieces }, i) => `<mask id="${id}-${i}" class="${id}" ${PEN} stroke="#fff">\n${pieces.join("\n")}\n</mask>`) +
      `\n</defs>\n<g class="${id}-ink" fill="${color}">\n` +
      lines(({ d, done }, i) => `<path opacity="0" mask="url(#${id}-${i})" d="${d}" style="${timing(0, done + SETTLE_MS)}"/>`) +
      `\n</g>\n<g class="${id}-set" fill="${color}">\n` +
      lines(({ d, done }) => `<path d="${d}" style="${timing(done, SETTLE_MS)}"/>`) +
      `\n</g>`,
    duration: clock + SETTLE_MS,
  };
}
