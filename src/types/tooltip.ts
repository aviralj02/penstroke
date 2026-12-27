import type { ReactNode, RefObject } from "react";
import type { Position } from "./geometry";

export type Side = "top" | "right" | "bottom" | "left";

export type Tip = { trigger: HTMLElement; label: string; side?: Side };

export type TipPlace = Position & { side: Side };

export type ShownTip = TipPlace & { label: string };

export type TooltipControls = {
  show: (tip: Tip, now?: boolean) => void;
  update: (tip: Tip) => void;
  hide: (trigger: HTMLElement) => void;
};

export type TooltipProps = { label: string | null; side?: Side; children: ReactNode };

export type TooltipProviderProps = { around: RefObject<HTMLElement | null>; children: ReactNode };
