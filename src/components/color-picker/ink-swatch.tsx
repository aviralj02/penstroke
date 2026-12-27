import type { CSSProperties } from "react";
import { Tooltip } from "@/components/tooltip/tooltip";
import type { InkSwatchProps } from "@/types/color";

export function InkSwatch({ ink, checked, onPick }: InkSwatchProps) {
  return (
    <Tooltip label={ink.name}>
      <label className="group relative grid h-9 w-7 cursor-pointer place-items-center sm:h-7 sm:w-9">
        <input
          type="radio"
          name="ink"
          aria-label={ink.name}
          className="peer sr-only"
          checked={checked}
          onChange={() => onPick(ink.value)}
        />
        <span
          className="size-4 rounded-full ring-offset-2 ring-offset-paper transition duration-150 ease-out group-hover:scale-110 peer-checked:ring-2 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-5 peer-focus-visible:outline-ink"
          style={{ background: ink.value, "--tw-ring-color": ink.value } as CSSProperties}
        />
      </label>
    </Tooltip>
  );
}
