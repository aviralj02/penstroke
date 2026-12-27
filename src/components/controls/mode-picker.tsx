"use client";

import { useState } from "react";
import { Tooltip } from "@/components/tooltip/tooltip";
import { DrawIcon } from "@/icons/draw-icon";
import { TypeIcon } from "@/icons/type-icon";
import type { ModePickerProps } from "@/types/controls";
import { Underline } from "./underline";

const MODES = [
  { id: "draw", label: "Draw", icon: DrawIcon },
  { id: "type", label: "Type", icon: TypeIcon },
] as const;

export function ModePicker({ mode, onChange }: ModePickerProps) {
  const [picked, setPicked] = useState(false);

  return (
    <fieldset className="-ml-2.5 flex shrink-0">
      <legend className="sr-only">How to sign</legend>
      {MODES.map(({ id, label, icon: Icon }) => (
        <Tooltip key={id} label={label}>
          <label
            data-picked={(picked && mode === id) || undefined}
            className="group relative flex h-10 cursor-pointer items-center gap-1.5 rounded-[10px] px-2 text-[13px] text-quiet transition-colors duration-150 hover:text-ink has-checked:text-ink has-focus-visible:outline-2 has-focus-visible:outline-ink sm:px-2.5"
          >
            <input
              type="radio"
              name="mode"
              aria-label={label}
              className="peer sr-only"
              checked={mode === id}
              onChange={() => {
                onChange(id);
                setPicked(true);
              }}
            />
            <Icon />
            <span className="max-sm:hidden">{label}</span>
            <Underline />
          </label>
        </Tooltip>
      ))}
    </fieldset>
  );
}
