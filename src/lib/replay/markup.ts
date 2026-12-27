import type { Piece } from "@/types/ink";

export const PEN = `fill="none" stroke-linecap="round" stroke-linejoin="round"`;

export const timing = (delay: number, duration: number) =>
  `animation-delay:${Math.round(delay)}ms;animation-duration:${Math.max(Math.round(duration), 1)}ms`;

export const drawn = (pieces: Piece[], start: number) =>
  pieces
    .map(
      ({ d, width, from, time }) =>
        `<path d="${d}" pathLength="1" stroke-width="${width}" style="${timing(start + from, time)}"/>`,
    )
    .join("\n");

export const drawingCss = (id: string) =>
  `@keyframes ${id}{from{stroke-dasharray:1 3;stroke-dashoffset:1.02}to{stroke-dasharray:1 3;stroke-dashoffset:0}}` +
  `.${id} path{animation:${id} linear backwards}`;
