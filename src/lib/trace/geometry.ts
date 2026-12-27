import type { Point } from "@/types/trace";

export const EM = 400;
export const distance = (a: Point, b: Point) => Math.hypot(a[0] - b[0], a[1] - b[1]);
