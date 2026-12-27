import type { Font, PathCommand } from "opentype.js";
import type { HANDS } from "@/constants/hands";
import type { Box } from "./geometry";

export type Hand = (typeof HANDS)[number];

export type LoadedHand = { hand: Hand; font: Font };

export type Glyph = { d: string; box: Box; commands: PathCommand[]; size: number; word: number };

export type Lettering = {
  glyphs: Glyph[];
  size: number;
  missing: string | undefined;
  line: number;
  caretAt: (index: number) => number;
};

export type Substitutions = {
  features: { tag: string; feature: { lookupListIndexes: number[] } }[];
  lookups: { lookupType: number }[];
};

export type LetteringInput = { active: boolean; hand: Hand; text: string };
