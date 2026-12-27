"use client";

import { useState } from "react";
import { hexToHsv, hsvToHex } from "@/lib/color";
import type { ColorPickerProps, Hsv } from "@/types/color";
import { HexField } from "./hex-field";
import { HueSlider } from "./hue-slider";
import { ShadeField } from "./shade-field";

export function ColorPanel({ color, onChange }: ColorPickerProps) {
  const [hsv, setHsv] = useState(() => hexToHsv(color));
  const [draft, setDraft] = useState<string | null>(null);

  if (hsvToHex(hsv) !== color) setHsv(hexToHsv(color));

  function pick(next: Hsv) {
    setHsv(next);
    setDraft(null);
    onChange(hsvToHex(next));
  }

  return (
    <div
      role="dialog"
      aria-label="Any colour"
      className="absolute top-full left-0 z-10 mt-2 w-59 animate-appear rounded-[18px] border border-rule bg-paper p-2 sm:top-[calc(var(--pad-h)+0.5rem)] sm:mt-0 sm:max-lg:[@media(height<43rem)]:top-0 sm:max-lg:[@media(height<43rem)]:left-full sm:max-lg:[@media(height<43rem)]:ml-2 lg:top-0 lg:right-full lg:left-auto lg:mr-2"
    >
      <ShadeField hsv={hsv} color={color} onPick={pick} />
      <HueSlider hue={hsv.h} onChange={(h) => pick({ ...hsv, h })} />
      <HexField color={color} draft={draft} onDraft={setDraft} onChange={onChange} />
    </div>
  );
}
