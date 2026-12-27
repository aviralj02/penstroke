import { EraseIcon } from "@/icons/erase-icon";
import { RedoIcon } from "@/icons/redo-icon";
import { UndoIcon } from "@/icons/undo-icon";
import type { EditControlsProps } from "@/types/controls";
import { IconButton } from "./icon-button";

export function EditControls({ canUndo, canRedo, canClear, onEdit }: EditControlsProps) {
  return (
    <div
      role="group"
      aria-label="Edit"
      className="relative col-start-2 row-start-3 mt-2.5 mr-2.5 flex items-center self-start justify-self-end rounded-[10px] bg-ink/5 p-[3px] sm:col-start-3 sm:row-start-2 sm:mt-3 sm:mr-0 sm:ml-3 sm:flex-col sm:justify-self-start"
    >
      <IconButton size="inset" icon={<UndoIcon />} label="Undo" disabled={!canUndo} onClick={() => onEdit("undo")} />
      <IconButton size="inset" icon={<RedoIcon />} label="Redo" disabled={!canRedo} onClick={() => onEdit("redo")} />
      <span className="mx-[3px] h-4 w-px bg-ink/12 sm:mx-0 sm:my-[3px] sm:h-px sm:w-4" />
      <IconButton size="inset" icon={<EraseIcon />} label="Clear" disabled={!canClear} onClick={() => onEdit("clear")} />
    </div>
  );
}
