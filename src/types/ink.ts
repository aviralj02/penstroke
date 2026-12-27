import type { Position } from "./geometry";

export type InkPoint = Position & { pressure: number; t: number };

export type Stroke = {
  id: number;
  startedAt: number;
  pen: boolean;
  points: InkPoint[];
};

export type StrokeShape = Pick<Stroke, "points" | "pen">;

export type InkLine = (Position & { width: number; t: number })[];

export type Piece = { d: string; width: number; from: number; time: number };
