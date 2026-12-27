import type { ComponentProps, ReactNode } from "react";
import type { FORMATS } from "@/constants/formats";
import type { EditAction } from "./history";
import type { Hand } from "./lettering";

export type Mode = "draw" | "type";

export type ModePickerProps = { mode: Mode; onChange: (mode: Mode) => void };

export type HandPickerProps = { hand: Hand; onChange: (hand: Hand) => void };

export type IconButtonSize = "small" | "inset";

export type IconButtonProps = Omit<ComponentProps<"button">, "children"> & {
  icon: ReactNode;
  label: string;
  size: IconButtonSize;
};

export type EditControlsProps = {
  canUndo: boolean;
  canRedo: boolean;
  canClear: boolean;
  onEdit: (action: EditAction) => void;
};

export type Format = (typeof FORMATS)[number];

export type DownloadControlProps = { disabled: boolean; onDownload: (format: Format) => void };

export type CopyState = "idle" | "done" | "failed";

export type ActionBarProps = {
  playing: boolean;
  disabled: boolean;
  copyState: CopyState;
  problem: string | null;
  onPlay: () => void;
  onCopy: () => void;
  onDownload: (format: Format) => void;
};

export type ProblemInput = {
  copyState: CopyState;
  pngFailed: boolean;
  drawing: boolean;
  fontFailed: boolean;
  missing: string | undefined;
};
