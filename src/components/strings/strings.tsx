"use client";

import { useEffect, useImperativeHandle, useRef } from "react";
import { ACROSS, LINES } from "@/constants/strings";
import { linePath } from "@/lib/line-path";
import type { StringsProps } from "@/types/strings";
import { ProgressLine } from "./progress-line";

const GIVE = 7;
const STIFFNESS = 0.024;

const atRest = () => ({ at: 0, offset: 0, speed: 0, target: 0, frame: 0 });

export function Strings({ ref, replayMs, color }: StringsProps) {
  const lines = useRef<(SVGSVGElement | null)[]>([]);
  const springs = useRef(LINES.map(atRest));

  useEffect(() => {
    const all = springs.current;
    return () => all.forEach((spring) => cancelAnimationFrame(spring.frame));
  }, []);

  useImperativeHandle(ref, () => ({
    push(x, y, dx, dy) {
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      [-dx, -dy, dx, dy].forEach((past, i) => {
        const spring = springs.current[i];
        const svg = lines.current[i]!;
        const { vertical, outward } = LINES[i];
        spring.target = past > 0 ? outward * GIVE * (1 - Math.exp(-past / 40)) : 0;
        if (past > 0) {
          const box = svg.getBoundingClientRect();
          spring.at = vertical ? y - box.top : x - box.left;
        }
        if (spring.frame || (!spring.target && !spring.offset)) return;

        let last = performance.now();
        const step = (now: number) => {
          const dt = Math.max(now - last, 0);
          last = now;
          const away = spring.offset - spring.target;
          const pull = (spring.speed + STIFFNESS * away) * dt;
          const decay = Math.exp(-STIFFNESS * dt);
          spring.offset = spring.target + (away + pull) * decay;
          spring.speed = (spring.speed - STIFFNESS * pull) * decay;
          const still = !spring.target && Math.abs(spring.offset) < 0.05 && Math.abs(spring.speed) < 0.001;
          if (still) Object.assign(spring, atRest());
          else spring.frame = requestAnimationFrame(step);
          svg.firstElementChild!.setAttribute("d", linePath(vertical, spring.at, spring.offset));
        };
        spring.frame = requestAnimationFrame(step);
      });
    },
  }));

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-clip">
      {LINES.map(({ id, vertical, place, delay }, i) => (
        <svg
          key={id}
          ref={(svg) => {
            lines.current[i] = svg;
          }}
          data-line={id}
          className={`absolute overflow-hidden stroke-rule ${place} ${
            vertical
              ? "top-0 h-full w-20 -translate-x-1/2 animate-down"
              : `${ACROSS} animate-across`
          }`}
          style={{ animationDelay: `${delay}ms` }}
        >
          <path d={linePath(vertical)} fill="none" />
        </svg>
      ))}
      {replayMs !== null && <ProgressLine duration={replayMs} color={color} />}
    </div>
  );
}
