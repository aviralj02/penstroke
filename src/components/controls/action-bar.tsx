import { CopyIcon } from "@/icons/copy-icon";
import { PlayIcon } from "@/icons/play-icon";
import type { ActionBarProps } from "@/types/controls";
import { DownloadControl } from "./download-control";
import { IconButton } from "./icon-button";

export function ActionBar({ playing, disabled, copyState, problem, onPlay, onCopy, onDownload }: ActionBarProps) {
  return (
    <div className="relative col-start-2 row-start-4 px-2.5 pt-2.5 sm:row-start-3 sm:px-3 sm:pt-3">
      <div className="flex items-center justify-between">
        <IconButton
          size="small"
          icon={<PlayIcon playing={playing} />}
          label={playing ? "Stop" : "Play"}
          disabled={disabled}
          onClick={onPlay}
        />
        <div className="flex items-center gap-1">
          <IconButton
            size="small"
            icon={<CopyIcon done={copyState === "done"} />}
            label={copyState === "done" ? "Copied" : "Copy SVG"}
            disabled={disabled}
            onClick={onCopy}
          />
          <DownloadControl disabled={disabled} onDownload={onDownload} />
        </div>
      </div>
      <p role="status" className={problem ? "pt-2 text-[13px]" : "sr-only"}>
        {problem ?? (copyState === "done" ? "SVG copied" : "")}
      </p>
    </div>
  );
}
