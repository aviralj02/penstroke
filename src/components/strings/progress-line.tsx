import { ACROSS, BOTTOM } from "@/constants/strings";
import { linePath } from "@/lib/line-path";
import type { ProgressLineProps } from "@/types/strings";

export function ProgressLine({ duration, color }: ProgressLineProps) {
  return (
    <svg
      data-progress
      className={`absolute ${BOTTOM.place} ${ACROSS} animate-fill`}
      style={{ animationDuration: `${duration}ms` }}
    >
      <path d={linePath(BOTTOM.vertical)} fill="none" stroke={color} />
    </svg>
  );
}
