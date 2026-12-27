"use client";

import type { KeyboardEvent, PointerEvent } from "react";
import { clamp } from "@/lib/clamp";
import type { ShadeFieldProps } from "@/types/color";

export function ShadeField({ hsv, color, onPick }: ShadeFieldProps) {
  function pickAt(event: PointerEvent<HTMLDivElement>) {
    const box = event.currentTarget.getBoundingClientRect();
    onPick({
      ...hsv,
      s: clamp((event.clientX - box.left) / box.width),
      v: 1 - clamp((event.clientY - box.top) / box.height),
    });
  }

  function nudge(event: KeyboardEvent) {
    const step = event.shiftKey ? 0.1 : 0.02;
    const move = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[event.key];
    if (!move) return;
    event.preventDefault();
    onPick({ ...hsv, s: clamp(hsv.s + move[0] * step), v: clamp(hsv.v + move[1] * step) });
  }

  return (
    <div
      role="slider"
      tabIndex={0}
      aria-label="Saturation and brightness"
      aria-valuenow={Math.round(hsv.s * 100)}
      aria-valuetext={`Saturation ${Math.round(hsv.s * 100)}%, brightness ${Math.round(hsv.v * 100)}%`}
      className="relative h-36 cursor-crosshair touch-none rounded-[10px]"
      style={{
        background: `linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, transparent), hsl(${hsv.h} 100% 50%)`,
      }}
      onKeyDown={nudge}
      onPointerDown={(event) => {
        event.currentTarget.setPointerCapture(event.pointerId);
        pickAt(event);
      }}
      onPointerMove={(event) => event.currentTarget.hasPointerCapture(event.pointerId) && pickAt(event)}
    >
      <span
        className="pointer-events-none absolute size-5 -translate-1/2 rounded-full border-3 border-white shadow-thumb"
        style={{
          left: `clamp(10px, ${hsv.s * 100}%, calc(100% - 10px))`,
          top: `clamp(10px, ${100 - hsv.v * 100}%, calc(100% - 10px))`,
          background: color,
        }}
      />
    </div>
  );
}
