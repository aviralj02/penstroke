"use client";

import { useCallback, useRef, useState } from "react";
import { ColorPicker } from "@/components/color-picker/color-picker";
import { ActionBar } from "@/components/controls/action-bar";
import { EditControls } from "@/components/controls/edit-controls";
import { HandPicker } from "@/components/controls/hand-picker";
import { ModePicker } from "@/components/controls/mode-picker";
import { NameField } from "@/components/name-field/name-field";
import { Paper } from "@/components/paper/paper";
import { Strings } from "@/components/strings/strings";
import { TooltipProvider } from "@/components/tooltip/tooltip-provider";
import { HANDS } from "@/constants/hands";
import { INKS } from "@/constants/inks";
import { useEditShortcuts } from "@/hooks/use-edit-shortcuts";
import { useExport } from "@/hooks/use-export";
import { useHistory } from "@/hooks/use-history";
import { useLettering } from "@/hooks/use-lettering";
import { useReplay } from "@/hooks/use-replay";
import { problemMessage } from "@/lib/problem-message";
import { replayLetters } from "@/lib/replay/letters";
import { replayStrokes } from "@/lib/replay/strokes";
import { boxOfLetters, boxOfStrokes } from "@/lib/svg/boxes";
import { exportId, toSvg } from "@/lib/svg/to-svg";
import type { Mode } from "@/types/controls";
import type { EditAction } from "@/types/history";
import type { Hand } from "@/types/lettering";
import type { StringsHandle } from "@/types/strings";
import { ReplayLayer } from "./replay-layer";

export function Studio() {
  const [mode, setMode] = useState<Mode>("draw");
  const [color, setColor] = useState(INKS[0].value);
  const [text, setText] = useState("");
  const [hand, setHand] = useState<Hand>(HANDS[0]);
  const pad = useRef<HTMLDivElement>(null);
  const strings = useRef<StringsHandle>(null);

  const drawing = mode === "draw";
  const { strokes, canUndo, canRedo, dispatch } = useHistory();
  const { replay, play, stop } = useReplay();
  const { letters, shownHand, fontFailed } = useLettering({ active: !drawing, hand, text });
  const empty = drawing ? !strokes.length : !text.trim() || !letters.glyphs.length;

  const edit = useCallback(
    (type: EditAction) => {
      stop();
      dispatch({ type });
    },
    [dispatch, stop],
  );
  useEditShortcuts(drawing, edit);

  const record = (id: string) =>
    drawing ? replayStrokes(strokes, color, id) : replayLetters(letters.glyphs, color, id);

  const { copyState, pngFailed, copySvg, download } = useExport(() =>
    toSvg(record(exportId()), drawing ? boxOfStrokes(strokes) : boxOfLetters(letters.glyphs)),
  );

  return (
    <TooltipProvider around={pad}>
      <Strings ref={strings} replayMs={replay?.duration ?? null} color={color} />

      <div className="relative col-start-2 row-start-1 flex h-13 items-center justify-between gap-2 self-end px-2.5 pb-1 sm:px-3 sm:pb-2">
        <ModePicker
          mode={mode}
          onChange={(next) => {
            stop();
            setMode(next);
          }}
        />
        {!drawing && (
          <HandPicker
            hand={hand}
            onChange={(next) => {
              stop();
              setHand(next);
            }}
          />
        )}
      </div>

      <div ref={pad} className="relative col-start-2 row-start-2">
        {drawing ? (
          <Paper
            strokes={strokes}
            color={color}
            hidden={!!replay}
            onStart={stop}
            onStroke={(stroke) => dispatch({ type: "add", stroke })}
            onPush={(...push) => strings.current?.push(...push)}
          />
        ) : (
          <NameField
            text={text}
            hand={shownHand}
            letters={letters}
            color={color}
            hidden={!!replay}
            onChange={(next) => {
              stop();
              setText(next);
            }}
          />
        )}
        {replay && <ReplayLayer markup={replay.markup} />}
      </div>

      <div className="relative z-10 col-start-2 row-start-3 ml-2 justify-self-start pt-2.5 sm:col-start-1 sm:row-start-2 sm:mr-3 sm:ml-0 sm:justify-self-end">
        <ColorPicker
          color={color}
          onChange={(next) => {
            stop();
            setColor(next);
          }}
        />
      </div>

      {drawing && <EditControls canUndo={canUndo} canRedo={canRedo} canClear={!empty} onEdit={edit} />}

      <ActionBar
        playing={!!replay}
        disabled={empty}
        copyState={copyState}
        problem={problemMessage({ copyState, pngFailed, drawing, fontFailed, missing: letters.missing })}
        onPlay={() => (replay ? stop() : play(record("replay")))}
        onCopy={copySvg}
        onDownload={download}
      />
    </TooltipProvider>
  );
}
