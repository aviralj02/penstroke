"use client";

import { PAGE } from "@/constants/page";
import { usePen } from "@/hooks/use-pen";
import type { PaperProps } from "@/types/paper";
import { Ink } from "./ink";

export function Paper({ strokes, color, hidden, ...events }: PaperProps) {
  const { live, held, settling, handleDown, handleMove, finish } = usePen(events);
  const nib = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"><circle cx="8" cy="8" r="3.5" fill="${color}" stroke="white"/></svg>`;

  return (
    <>
      {!strokes.length && !live && (
        <p className="pointer-events-none absolute inset-0 grid place-items-center text-[13px] text-quiet">
          Sign here
        </p>
      )}
      <svg
        role="img"
        aria-label={strokes.length ? "Your signature" : "Signing area"}
        viewBox={`0 0 ${PAGE.width} ${PAGE.height}`}
        className="absolute inset-0 size-full touch-none overflow-visible select-none"
        style={{ cursor: held ? "none" : `url("data:image/svg+xml,${encodeURIComponent(nib)}") 8 8, crosshair` }}
        onPointerDown={handleDown}
        onPointerMove={handleMove}
        onPointerUp={(e) => finish(e, true)}
        onPointerCancel={(e) => finish(e, false)}
        onLostPointerCapture={(e) => finish(e, true)}
      >
        <g
          data-ink
          fill="none"
          stroke={color}
          strokeLinecap="round"
          strokeLinejoin="round"
          visibility={hidden ? "hidden" : undefined}
        >
          {strokes.map((s) => (
            <Ink key={s.id} stroke={s} amount={settling?.id === s.id ? settling.k : 1} />
          ))}
          {live && <Ink stroke={live} amount={0} />}
        </g>
        {held && <circle data-nib cx={held.x} cy={held.y} r={3.5} fill={color} stroke="white" pointerEvents="none" />}
      </svg>
    </>
  );
}
