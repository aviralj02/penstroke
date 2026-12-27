import type { InkLine } from "./ink";

export type Replay = { markup: string; duration: number };

export type TimedStroke = { runs: InkLine[]; duration: number };

export type LetterShape = { d: string; pieces: string[]; done: number };

export type ReplayLayerProps = { markup: string };
