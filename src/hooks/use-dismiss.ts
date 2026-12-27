import { useEffect, useEffectEvent } from "react";
import type { DismissInput } from "@/types/dismiss";

export function useDismiss({ open, root, trigger, onClose }: DismissInput) {
  const close = useEffectEvent(onClose);

  useEffect(() => {
    if (!open) return;
    function onDown(event: PointerEvent) {
      if (!root.current?.contains(event.target as Node)) close();
    }
    function onKey(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      close();
      trigger.current?.focus();
    }
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [open, root, trigger]);
}
