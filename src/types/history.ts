import type { Stroke } from "./ink";

export type HistoryState = { past: Stroke[][]; strokes: Stroke[]; future: Stroke[][] };

export type EditAction = "undo" | "redo" | "clear";

export type HistoryAction = { type: "add"; stroke: Stroke } | { type: EditAction };
