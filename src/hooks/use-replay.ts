import { useCallback, useEffect, useState } from "react";
import type { Replay } from "@/types/replay";

export function useReplay() {
  const [replay, play] = useState<Replay | null>(null);
  const stop = useCallback(() => play(null), []);

  useEffect(() => {
    if (!replay) return;
    const timer = setTimeout(stop, replay.duration + 80);
    return () => clearTimeout(timer);
  }, [replay, stop]);

  return { replay, play, stop };
}
