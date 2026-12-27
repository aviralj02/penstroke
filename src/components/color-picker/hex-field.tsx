import { parseHex } from "@/lib/color";
import type { HexFieldProps } from "@/types/color";

export function HexField({ color, draft, onDraft, onChange }: HexFieldProps) {
  return (
    <input
      type="text"
      aria-label="Hex colour"
      spellCheck={false}
      maxLength={7}
      value={draft ?? color.toUpperCase()}
      onChange={(event) => {
        onDraft(event.target.value);
        const hex = parseHex(event.target.value);
        if (hex) onChange(hex);
      }}
      onBlur={() => onDraft(null)}
      className="mt-2 ml-auto block h-9 w-22 rounded-[10px] bg-ink/5 px-2.5 text-[13px] tabular-nums outline-hidden transition-colors duration-200 focus:bg-ink/10"
    />
  );
}
