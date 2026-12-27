import type { RefObject } from "react";

export type DismissInput = {
  open: boolean;
  root: RefObject<HTMLElement | null>;
  trigger: RefObject<HTMLElement | null>;
  onClose: () => void;
};
