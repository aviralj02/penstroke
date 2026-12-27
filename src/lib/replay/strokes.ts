import { piecesOf } from "@/lib/ink/pieces";
import type { Stroke } from "@/types/ink";
import type { Replay } from "@/types/replay";
import { drawingCss, drawn, PEN } from "./markup";

const MAX_PAUSE = 800;
const lengthOf = (stroke: Stroke) => stroke.points[stroke.points.length - 1].t;

export function replayStrokes(strokes: Stroke[], color: string, id: string): Replay {
  let clock = 0;
  const groups = strokes.map((stroke, i) => {
    if (i > 0) {
      const previous = strokes[i - 1];
      const pause = stroke.startedAt - (previous.startedAt + lengthOf(previous));
      clock += Math.min(Math.max(pause, 0), MAX_PAUSE);
    }
    const start = clock;
    clock += lengthOf(stroke);
    return `<g class="${id}">\n${drawn(piecesOf(stroke), start)}\n</g>`;
  });
  return {
    markup: `<style>${drawingCss(id)}</style>\n<g ${PEN} stroke="${color}">\n${groups.join("\n")}\n</g>`,
    duration: clock,
  };
}
