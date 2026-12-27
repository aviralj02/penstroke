import type { Position } from "./geometry";

export type TracePoint = Position & { width: number; up: boolean };

export type Part = { d: string; strokes: TracePoint[][]; bars: TracePoint[][] };

export type Point = [number, number];

export type Contour = { d: string; points: Point[] };

export type Crossing = { x: number; turn: number };

export type GraphNode = { at: Point; reach: number };

export type Edge = { a: number; b: number; line: Point[]; length: number };

export type Graph = { nodes: GraphNode[]; edges: Edge[]; ends: (node: number) => number };

export type Step = number;

export type RouteStep = { step: Step; lift: boolean };

export type RouteState = RouteStep & { done: number; cost: number; back: RouteState | null };
