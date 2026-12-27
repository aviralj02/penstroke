import type { INKS } from "@/constants/inks";

export type Hsv = { h: number; s: number; v: number };

export type InkColor = (typeof INKS)[number];

export type ColorPickerProps = { color: string; onChange: (color: string) => void };

export type InkSwatchProps = { ink: InkColor; checked: boolean; onPick: (color: string) => void };

export type ShadeFieldProps = { hsv: Hsv; color: string; onPick: (next: Hsv) => void };

export type HueSliderProps = { hue: number; onChange: (hue: number) => void };

export type HexFieldProps = {
  color: string;
  draft: string | null;
  onDraft: (draft: string | null) => void;
  onChange: (color: string) => void;
};
