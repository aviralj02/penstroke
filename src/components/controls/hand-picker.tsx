import { Tooltip } from "@/components/tooltip/tooltip";
import { HANDS } from "@/constants/hands";
import type { HandPickerProps } from "@/types/controls";
import { Underline } from "./underline";

export function HandPicker({ hand, onChange }: HandPickerProps) {
  return (
    <fieldset className="-mr-2.5 flex min-w-0">
      <legend className="sr-only">Handwriting</legend>
      {HANDS.map((option) => (
        <Tooltip key={option.id} label={option.name}>
          <label
            className="relative grid h-10 w-13 min-w-0 cursor-pointer place-items-center rounded-[10px] text-quiet transition-colors duration-150 hover:text-ink has-checked:text-ink has-focus-visible:outline-2 has-focus-visible:-outline-offset-2 has-focus-visible:outline-ink"
          >
            <input
              type="radio"
              name="hand"
              aria-label={option.name}
              className="peer sr-only"
              checked={hand.id === option.id}
              onChange={() => onChange(option)}
            />
            <span aria-hidden className="leading-none" style={{ fontFamily: option.id, fontSize: option.size * 0.25 }}>
              Aa
            </span>
            <Underline />
          </label>
        </Tooltip>
      ))}
    </fieldset>
  );
}
