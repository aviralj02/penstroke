import { ICON_MOVE } from "@/constants/icon-move";
import type { CopyIconProps } from "@/types/icons";
import { Icon } from "./icon";

export function CopyIcon({ done }: CopyIconProps) {
  return (
    <Icon>
      <g className={`origin-[10px_10px] transition duration-150 ease-glide ${done ? "scale-75 opacity-0" : ""}`}>
        <path
          className={`${ICON_MOVE} group-hover:translate-[0.4px]`}
          d="M12.9 4.9C12.4 3.7 11.5 3.25 10.1 3.25H6.6C4.3 3.25 3.25 4.3 3.25 6.6V10.1C3.25 11.5 3.7 12.4 4.9 12.9"
        />
        <path
          className={`${ICON_MOVE} group-hover:-translate-[0.4px]`}
          d="M7.5 10.6C7.5 8.4 8.4 7.5 10.6 7.5H13.65C15.85 7.5 16.75 8.4 16.75 10.6V13.65C16.75 15.85 15.85 16.75 13.65 16.75H10.6C8.4 16.75 7.5 15.85 7.5 13.65Z"
        />
      </g>
      {done && <path pathLength={1} className="animate-write [animation-duration:260ms]" d="M4 10.7C5.8 11.7 7.1 13.2 8 15.1C9.6 10.9 12.2 7.6 16 5.1" />}
    </Icon>
  );
}
