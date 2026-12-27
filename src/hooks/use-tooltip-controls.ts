import { createContext, use } from "react";
import type { TooltipControls } from "@/types/tooltip";

export const TooltipContext = createContext<TooltipControls | null>(null);

export function useTooltipControls() {
  const controls = use(TooltipContext);
  if (!controls) throw new Error("Tooltip needs a TooltipProvider above it");
  return controls;
}
