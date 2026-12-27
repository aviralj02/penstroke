import type { Box } from "@/types/geometry";
import type { Replay } from "@/types/replay";

export const exportId = () => `sign-${Math.random().toString(36).slice(2, 8)}`;

export function toSvg({ markup }: Replay, box: Box) {
  const x = Math.floor(box.left) - 10;
  const y = Math.floor(box.top) - 10;
  const width = Math.ceil(box.right) + 10 - x;
  const height = Math.ceil(box.bottom) + 10 - y;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="${x} ${y} ${width} ${height}">\n${markup}\n</svg>\n`;
}
