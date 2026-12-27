import { PAGE } from "@/constants/page";
import type { NameOutlinesProps } from "@/types/name-field";

export function NameOutlines({ text, letters, color, hidden }: NameOutlinesProps) {
  return (
    <svg
      aria-hidden
      viewBox={`0 0 ${PAGE.width} ${PAGE.height}`}
      className={`absolute inset-0 size-full ${text ? "" : "opacity-20"}`}
      fill={text ? color : "currentColor"}
      visibility={hidden ? "hidden" : undefined}
      data-letters
    >
      {letters.glyphs.map((glyph, i) => (
        <path key={i} d={glyph.d} />
      ))}
    </svg>
  );
}
