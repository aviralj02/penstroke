import type { Hand, Lettering } from "./lettering";

export type TextSelection = { start: number; end: number };

export type NameFieldProps = {
  text: string;
  hand: Hand;
  letters: Lettering;
  color: string;
  hidden: boolean;
  onChange: (text: string) => void;
};

export type CaretProps = { text: string; letters: Lettering; selection: TextSelection; color: string };

export type NameOutlinesProps = Pick<NameFieldProps, "text" | "letters" | "color" | "hidden">;
