import { useEffect, useMemo, useState } from "react";
import { PAGE } from "@/constants/page";
import { letter } from "@/lib/lettering/letter";
import { loadHand } from "@/lib/lettering/load-hand";
import type { Lettering, LetteringInput, LoadedHand } from "@/types/lettering";

const PLACEHOLDER = "your name";
const NO_LETTERS: Lettering = {
  glyphs: [],
  size: 72,
  missing: undefined,
  line: PAGE.line,
  caretAt: () => PAGE.width / 2,
};

export function useLettering({ active, hand, text }: LetteringInput) {
  const [loaded, setLoaded] = useState<LoadedHand | null>(null);
  const [fontFailed, setFontFailed] = useState(false);
  const letters = useMemo(
    () => (loaded ? letter(loaded.font, loaded.hand, text || PLACEHOLDER) : NO_LETTERS),
    [loaded, text],
  );

  useEffect(() => {
    if (!active) return;
    let current = true;
    loadHand(hand.id).then(
      (font) => {
        if (!current) return;
        setLoaded({ hand, font });
        setFontFailed(false);
      },
      () => current && setFontFailed(true),
    );
    return () => {
      current = false;
    };
  }, [active, hand]);

  return { letters, shownHand: loaded?.hand ?? hand, fontFailed };
}
