import type { Stroke } from "./ink";

export type PenEvents = {
  onStart: () => void;
  onStroke: (stroke: Stroke) => void;
  onPush: (x: number, y: number, dx: number, dy: number) => void;
};

export type PaperProps = PenEvents & { strokes: Stroke[]; color: string; hidden: boolean };

export type InkProps = { stroke: Stroke; amount?: number };

export type ActivePen = { pointerId: number; type: string; stroke: Stroke };

export type Settling = { id: number; k: number };
