import { useRef, useState } from "react";
import { saveFile } from "@/lib/save-file";
import { toPng } from "@/lib/svg/to-png";
import type { CopyState, Format } from "@/types/controls";

export function useExport(exportSvg: () => string) {
  const [copyState, setCopyState] = useState<CopyState>("idle");
  const [pngFailed, setPngFailed] = useState(false);
  const copyTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  async function copySvg() {
    clearTimeout(copyTimer.current);
    try {
      await navigator.clipboard.writeText(exportSvg());
      setCopyState("done");
    } catch {
      setCopyState("failed");
    }
    copyTimer.current = setTimeout(() => setCopyState("idle"), 2000);
  }

  function downloadSvg() {
    setPngFailed(false);
    saveFile(new Blob([exportSvg()], { type: "image/svg+xml" }), "signature.svg");
  }

  async function downloadPng() {
    try {
      saveFile(await toPng(exportSvg()), "signature.png");
      setPngFailed(false);
    } catch {
      setPngFailed(true);
    }
  }

  function download(format: Format) {
    if (format === "PNG") downloadPng();
    else downloadSvg();
  }

  return { copyState, pngFailed, copySvg, download };
}
