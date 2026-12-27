import { PAGE } from "@/constants/page";
import type { ReplayLayerProps } from "@/types/replay";

export function ReplayLayer({ markup }: ReplayLayerProps) {
  return (
    <svg
      aria-hidden
      data-replay
      viewBox={`0 0 ${PAGE.width} ${PAGE.height}`}
      className="pointer-events-none absolute inset-0 size-full"
      dangerouslySetInnerHTML={{ __html: markup }}
    />
  );
}
