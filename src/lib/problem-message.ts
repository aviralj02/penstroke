import type { ProblemInput } from "@/types/controls";

export function problemMessage({ copyState, pngFailed, drawing, fontFailed, missing }: ProblemInput) {
  if (copyState === "failed") return "Couldn’t copy. Download the SVG instead.";
  if (pngFailed) return "Couldn’t make the PNG. Download the SVG instead.";
  if (drawing) return null;
  if (fontFailed) return "Couldn’t load this handwriting. Try another.";
  if (missing) return `This handwriting has no “${missing}”.`;
  return null;
}
