"use client";

import { useRef, useState, type CSSProperties } from "react";
import { Tooltip } from "@/components/tooltip/tooltip";
import { INKS } from "@/constants/inks";
import { useDismiss } from "@/hooks/use-dismiss";
import type { ColorPickerProps } from "@/types/color";
import { ColorPanel } from "./color-panel";
import { InkSwatch } from "./ink-swatch";

export function ColorPicker({ color, onChange }: ColorPickerProps) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const custom = !INKS.some((ink) => ink.value === color);

  useDismiss({ open, root, trigger, onClose: () => setOpen(false) });

  return (
    <div ref={root} className="relative flex items-center sm:flex-col">
      <fieldset className="flex sm:flex-col">
        <legend className="sr-only">Ink colour</legend>
        {INKS.map((ink) => (
          <InkSwatch key={ink.name} ink={ink} checked={color === ink.value} onPick={onChange} />
        ))}
      </fieldset>
      <Tooltip label={open ? null : "Any colour"}>
        <button
          ref={trigger}
          type="button"
          aria-label="Any colour"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="group grid size-9 place-items-center rounded-[10px] transition-colors duration-150 hover:bg-ink/7 aria-expanded:bg-ink/7"
        >
          <span
            className="spectrum size-6"
            style={{ "--centre": custom ? color : "var(--color-paper)" } as CSSProperties}
          />
        </button>
      </Tooltip>
      {open && <ColorPanel color={color} onChange={onChange} />}
    </div>
  );
}
