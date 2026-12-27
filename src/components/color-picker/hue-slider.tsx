import type { CSSProperties } from "react";
import type { HueSliderProps } from "@/types/color";

export function HueSlider({ hue, onChange }: HueSliderProps) {
  return (
    <input
      type="range"
      aria-label="Hue"
      min={0}
      max={359}
      value={Math.round(hue)}
      onChange={(event) => onChange(Number(event.target.value))}
      className="hue mt-2.5 block w-full"
      style={{ "--thumb": `hsl(${hue} 100% 50%)` } as CSSProperties}
    />
  );
}
