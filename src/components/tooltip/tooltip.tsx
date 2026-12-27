"use client";

import { useEffect, useRef } from "react";
import { useTooltipControls } from "@/hooks/use-tooltip-controls";
import type { TooltipProps } from "@/types/tooltip";

export function Tooltip({ label, side, children }: TooltipProps) {
  const controls = useTooltipControls();
  const root = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const trigger = root.current!;
    if (label) controls.update({ trigger, label, side });
    else controls.hide(trigger);
  }, [controls, label, side]);

  useEffect(() => {
    const trigger = root.current!;
    return () => controls.hide(trigger);
  }, [controls]);

  function show(now?: boolean) {
    const trigger = root.current!;
    if (label && trigger.innerText.trim() !== label) controls.show({ trigger, label, side }, now);
  }

  return (
    <span
      ref={root}
      className="flex min-w-0"
      onPointerEnter={(event) => event.pointerType !== "touch" && show()}
      onPointerLeave={() => controls.hide(root.current!)}
      onFocus={(event) => event.target.matches(":focus-visible") && show(true)}
      onBlur={() => controls.hide(root.current!)}
    >
      {children}
    </span>
  );
}
