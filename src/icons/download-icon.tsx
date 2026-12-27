import { ICON_MOVE } from "@/constants/icon-move";
import { Icon } from "./icon";

export function DownloadIcon() {
  return (
    <Icon>
      <path
        className={`${ICON_MOVE} group-hover:translate-y-[1.25px]`}
        d="M10 3V11.9M6.4 8.3C8 9 9.3 10.2 10 11.9C10.7 10.2 12 9 13.6 8.3"
      />
      <path d="M3.25 12.6C3.4 15.6 4.7 16.75 7.4 16.75H12.6C15.3 16.75 16.6 15.6 16.75 12.6" />
    </Icon>
  );
}
