import { PAGE } from "@/constants/page";
import type { CaretProps } from "@/types/name-field";

export function Caret({ text, letters, selection, color }: CaretProps) {
  const { size, line, caretAt } = letters;
  const from = caretAt(selection.start);
  const to = caretAt(selection.end);
  const top = line - size * 0.42;
  const bottom = line + size * 0.08;

  return (
    <svg
      aria-hidden
      viewBox={`0 0 ${PAGE.width} ${PAGE.height}`}
      className="pointer-events-none absolute inset-0 size-full"
    >
      {selection.start === selection.end ? (
        <path
          key={`${text}|${selection.end}`}
          data-caret
          d={`M${to} ${top}V${bottom}`}
          strokeWidth={1.25}
          strokeLinecap="round"
          className="animate-blink stroke-quiet"
        />
      ) : (
        <path
          data-selection
          d={`M${from} ${top}H${to}V${bottom}H${from}Z`}
          fill={color}
          opacity={0.14}
        />
      )}
    </svg>
  );
}
