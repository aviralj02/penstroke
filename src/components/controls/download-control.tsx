"use client";

import { useState } from "react";
import { Tooltip } from "@/components/tooltip/tooltip";
import { FORMATS } from "@/constants/formats";
import { DownloadIcon } from "@/icons/download-icon";
import type { DownloadControlProps, Format } from "@/types/controls";

export function DownloadControl({ disabled, onDownload }: DownloadControlProps) {
  const [format, setFormat] = useState<Format>("SVG");
  const action = `Download ${format}`;

  return (
    <fieldset
      disabled={disabled}
      className="flex h-8 rounded-[10px] bg-ink p-[3px] text-[12px] text-white transition-opacity duration-200 disabled:opacity-30"
    >
      <legend className="sr-only">Download</legend>
      <div className="relative grid grid-cols-2">
        <span
          aria-hidden
          className={`absolute inset-y-0 left-0 w-1/2 rounded-[7px] bg-white/18 transition-transform duration-250 ease-glide motion-reduce:transition-none ${format === "SVG" ? "translate-x-full" : ""}`}
        />
        {FORMATS.map((id) => (
          <label
            key={id}
            className="relative grid w-10 cursor-pointer place-items-center rounded-[7px] text-white/65 transition-colors duration-150 hover:text-white in-disabled:pointer-events-none has-checked:text-white has-focus-visible:outline-2 has-focus-visible:-outline-offset-2 has-focus-visible:outline-white"
          >
            <input
              type="radio"
              name="format"
              className="sr-only"
              checked={format === id}
              onChange={() => setFormat(id)}
            />
            {id}
          </label>
        ))}
      </div>
      <Tooltip label={action}>
        <button
          type="button"
          aria-label={action}
          onClick={() => onDownload(format)}
          className="group ml-[3px] grid w-10 place-items-center rounded-[7px] bg-paper text-ink transition-colors duration-150 hover:bg-white/90 focus-visible:-outline-offset-3 active:bg-white/80 disabled:pointer-events-none [&_svg]:size-4"
        >
          <DownloadIcon />
        </button>
      </Tooltip>
    </fieldset>
  );
}
