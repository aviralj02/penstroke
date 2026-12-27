import { PAGE } from "@/constants/page";

const MARGIN = 3;
const within = (n: number, size: number) => Math.min(Math.max(n, MARGIN), size - MARGIN);
export const keepInside = (x: number, y: number) => ({ x: within(x, PAGE.width), y: within(y, PAGE.height) });
