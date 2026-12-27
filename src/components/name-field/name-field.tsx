"use client";

import { useState } from "react";
import { PAGE } from "@/constants/page";
import type { NameFieldProps, TextSelection } from "@/types/name-field";
import { Caret } from "./caret";
import { NameOutlines } from "./name-outlines";

export function NameField({ text, hand, letters, color, hidden, onChange }: NameFieldProps) {
  const [focused, setFocused] = useState(false);
  const [selection, setSelection] = useState<TextSelection>({ start: text.length, end: text.length });
  const select = ({ selectionStart, selectionEnd }: HTMLInputElement) =>
    setSelection({ start: selectionStart ?? 0, end: selectionEnd ?? 0 });

  return (
    <div className="@container absolute inset-0 overflow-hidden">
      <NameOutlines text={text} letters={letters} color={color} hidden={hidden} />
      {focused && !hidden && <Caret text={text} letters={letters} selection={selection} color={color} />}
      <input
        autoFocus
        type="text"
        aria-label="Your name"
        value={text}
        maxLength={40}
        autoComplete="off"
        spellCheck={false}
        onChange={(event) => {
          select(event.currentTarget);
          onChange(event.currentTarget.value);
        }}
        onSelect={(event) => select(event.currentTarget)}
        onFocus={(event) => {
          setFocused(true);
          select(event.currentTarget);
        }}
        onBlur={() => setFocused(false)}
        className="absolute inset-x-0 top-0 h-[116%] cursor-text bg-transparent text-center text-transparent caret-transparent outline-none selection:bg-transparent selection:text-transparent"
        style={{
          fontFamily: hand.id,
          fontSize: `${(letters.size / PAGE.width) * 100}cqw`,
        }}
      />
    </div>
  );
}
