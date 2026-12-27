import type { InkPoint } from "@/types/ink";

export function pressureFromSpeed(previous: InkPoint, x: number, y: number, t: number) {
  const dt = Math.max(t - previous.t, 1);
  const speed = Math.hypot(x - previous.x, y - previous.y) / dt;
  const target = 0.12 + 0.78 * Math.exp(-speed / 1.1);
  return previous.pressure + (target - previous.pressure) * (1 - Math.exp(-dt / 60));
}
