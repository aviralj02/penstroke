import type { CSSProperties } from "react";
import type { PlayIconProps } from "@/types/icons";
import { Icon } from "./icon";

const PLAY =
  "M5.25 6.6Q5.25 3 8.35 4.83L14.15 8.26Q15.63 9.13 15.63 10L15.63 10Q15.63 10.87 14.15 11.74L8.35 15.17Q5.25 17 5.25 13.4Z";
const STOP =
  "M4.75 8.25Q4.75 4.75 8.25 4.75L11.75 4.75Q15.25 4.75 15.25 8.25L15.25 11.75Q15.25 15.25 11.75 15.25L8.25 15.25Q4.75 15.25 4.75 11.75Z";

export function PlayIcon({ playing }: PlayIconProps) {
  const d = playing ? STOP : PLAY;
  return (
    <Icon>
      <path d={d} className="transition-[d] duration-300 ease-glide" style={{ d: `path("${d}")` } as CSSProperties} />
    </Icon>
  );
}
