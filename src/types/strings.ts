import type { Ref } from "react";

export type StringsHandle = {
  push: (x: number, y: number, dx: number, dy: number) => void;
};

export type StringsProps = { ref: Ref<StringsHandle>; replayMs: number | null; color: string };

export type ProgressLineProps = { duration: number; color: string };
