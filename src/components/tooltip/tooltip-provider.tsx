"use client";

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { TooltipContext } from "@/hooks/use-tooltip-controls";
import { place } from "@/lib/tooltip/place";
import { swapLabels } from "@/lib/tooltip/swap-labels";
import type { ShownTip, Tip, TooltipControls, TooltipProviderProps } from "@/types/tooltip";

const OPEN_MS = 350;
const CLOSE_MS = 90;
const WARM_MS = 400;

export function TooltipProvider({ around, children }: TooltipProviderProps) {
  const [tip, setTip] = useState<Tip | null>(null);
  const [open, setOpen] = useState(false);
  const anchor = useRef<HTMLDivElement>(null);
  const bubble = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);
  const leaving = useRef<HTMLSpanElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const wanted = useRef<HTMLElement | null>(null);
  const warmUntil = useRef(0);
  const shown = useRef<ShownTip | null>(null);

  const close = useCallback(() => {
    clearTimeout(timer.current);
    wanted.current = null;
    if (warmUntil.current === Infinity) warmUntil.current = performance.now() + WARM_MS;
    setOpen(false);
  }, []);

  const controls = useMemo<TooltipControls>(
    () => ({
      show(next, now) {
        clearTimeout(timer.current);
        wanted.current = next.trigger;
        const reveal = () => {
          warmUntil.current = Infinity;
          setTip(next);
          setOpen(true);
        };
        if (now || performance.now() < warmUntil.current) reveal();
        else timer.current = setTimeout(reveal, OPEN_MS);
      },
      update(next) {
        if (wanted.current === next.trigger) setTip((tip) => (tip?.trigger === next.trigger ? next : tip));
      },
      hide(trigger) {
        if (wanted.current !== trigger) return;
        clearTimeout(timer.current);
        timer.current = setTimeout(close, CLOSE_MS);
      },
    }),
    [close],
  );

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    window.addEventListener("scroll", close, true);
    window.addEventListener("resize", close);
    window.addEventListener("blur", close);
    return () => {
      clearTimeout(timer.current);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", close, true);
      window.removeEventListener("resize", close);
      window.removeEventListener("blur", close);
    };
  }, [close]);

  useLayoutEffect(() => {
    if (!open || !tip) {
      shown.current = null;
      return;
    }
    const node = anchor.current!;
    const text = label.current!;
    const last = shown.current;
    const width = text.offsetWidth;
    const next = { ...place(tip, width, text.offsetHeight, around.current), label: tip.label };
    const glides = last?.side === next.side;
    node.toggleAttribute("data-glide", glides);
    node.dataset.side = next.side;
    node.style.transform = `translate(${next.x}px, ${next.y}px)`;
    bubble.current!.style.width = `${width}px`;
    if (glides && last.label !== next.label) {
      swapLabels(text, leaving.current!, last.label, next.x - last.x, next.y - last.y);
    }
    shown.current = next;
  }, [open, tip, around]);

  return (
    <TooltipContext value={controls}>
      {children}
      <div
        ref={anchor}
        aria-hidden
        data-tooltip={open ? "open" : "closed"}
        className="pointer-events-none fixed top-0 left-0 z-50 flex size-0 items-center justify-center data-glide:transition-transform data-glide:duration-250 data-glide:ease-glide data-[side=bottom]:items-start data-[side=left]:justify-end data-[side=right]:justify-start data-[side=top]:items-end motion-reduce:transition-none"
      >
        <div
          ref={bubble}
          className="tip grid shrink-0 grid-cols-[minmax(0,1fr)] justify-items-center overflow-clip rounded-lg bg-ink text-[12.5px] leading-4 whitespace-nowrap text-white ring-[1.5px] ring-paper *:col-start-1 *:row-start-1 *:w-max *:px-2.5 *:py-1.5"
        >
          <span ref={leaving} className="opacity-0" />
          <span ref={label} data-tooltip-label>
            {tip?.label}
          </span>
        </div>
      </div>
    </TooltipContext>
  );
}
