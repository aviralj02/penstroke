import type { Position } from "@/types/geometry";
import type { Side, Tip, TipPlace } from "@/types/tooltip";

const GAP = 8;
const SCREEN_MARGIN = 8;

export function place(
  { trigger, side: asked }: Tip,
  width: number,
  height: number,
  around: HTMLElement | null,
): TipPlace {
  const box = trigger.getBoundingClientRect();
  const middleX = box.left + box.width / 2;
  const middleY = box.top + box.height / 2;
  const screenWidth = document.documentElement.clientWidth;
  const screenHeight = window.innerHeight;

  const outward = (): Side => {
    const centre = around?.getBoundingClientRect();
    if (!centre || middleY < centre.top) return "top";
    if (middleY > centre.bottom) return "bottom";
    return middleX < centre.left + centre.width / 2 ? "left" : "right";
  };
  const at: Record<Side, Position> = {
    top: { x: middleX - width / 2, y: box.top - GAP - height },
    bottom: { x: middleX - width / 2, y: box.bottom + GAP },
    left: { x: box.left - GAP - width, y: middleY - height / 2 },
    right: { x: box.right + GAP, y: middleY - height / 2 },
  };
  const hasRoom = (side: Side) =>
    side === "top"
      ? at.top.y >= SCREEN_MARGIN
      : side === "bottom"
        ? at.bottom.y + height <= screenHeight - SCREEN_MARGIN
        : side === "left"
          ? at.left.x >= SCREEN_MARGIN
          : at.right.x + width <= screenWidth - SCREEN_MARGIN;

  const first = asked ?? outward();
  const side = [first, "top" as const, "bottom" as const].find(hasRoom) ?? first;
  const keep = (n: number, size: number, screen: number) =>
    Math.round(Math.max(SCREEN_MARGIN, Math.min(n, screen - SCREEN_MARGIN - size)));
  const left = keep(at[side].x, width, screenWidth);
  const top = keep(at[side].y, height, screenHeight);
  return {
    side,
    x: side === "left" ? left + width : side === "right" ? left : left + width / 2,
    y: side === "top" ? top + height : side === "bottom" ? top : top + height / 2,
  };
}
