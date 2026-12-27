import { memo } from "react";
import { piecesOf } from "@/lib/ink/pieces";
import type { InkProps } from "@/types/paper";

export const Ink = memo(function Ink({ stroke, amount }: InkProps) {
  return (
    <g>
      {piecesOf(stroke, amount).map((piece, i) => (
        <path key={i} d={piece.d} strokeWidth={piece.width} />
      ))}
    </g>
  );
});
