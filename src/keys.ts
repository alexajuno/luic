import { type KeyboardEvent as ReactKeyboardEvent, useRef } from "react";

const BY_CODE: Record<string, string> = {
  Escape: "Escape", Enter: "Enter", NumpadEnter: "Enter", ArrowUp: "ArrowUp", ArrowDown: "ArrowDown", ArrowLeft: "ArrowLeft", ArrowRight: "ArrowRight", Backspace: "Backspace", Tab: "Tab",
};

export function keyOf(e: KeyboardEvent | ReactKeyboardEvent): string {
  if (e.key !== "Process" && e.key !== "Unidentified") return e.key;
  const digit = /^(?:Digit|Numpad)(\d)$/.exec(e.code);
  return BY_CODE[e.code] ?? (digit ? digit[1] : e.key);
}

const SHOWN: Record<string, string> = { ArrowLeft: "←", ArrowRight: "→", ArrowUp: "↑", ArrowDown: "↓", Enter: "↵", Backspace: "⌫" };
export const moves = (key: string) => key in SHOWN;

export function pressed(e: KeyboardEvent): string | null {
  const code = e.code === "BracketLeft" ? "[" : e.code === "Backquote" ? "`" : /^Key([A-Z])$/.exec(e.code)?.[1], key = (e.key === "Process" || e.key === "Unidentified") && code ? code : e.key;
  if (e.altKey || key === "Control" || key === "Meta" || key === "Shift") return null;
  const name = SHOWN[key] ?? (key.length === 1 ? key.toUpperCase() : key), shift = e.shiftKey && (key.length > 1 || /[a-z]/i.test(key));
  return [(e.ctrlKey || e.metaKey) && "Ctrl", shift && "Shift", name].filter(Boolean).join(" ");
}

export const inField = (e: KeyboardEvent) => Boolean((e.target as Element).closest?.("input:not([readonly]), textarea, select, [contenteditable]"));

export const enterSends = (e: { ctrlKey: boolean; metaKey: boolean; shiftKey: boolean }) =>
  !e.shiftKey && (e.ctrlKey || e.metaKey || !matchMedia("(pointer: coarse)").matches);

export function useEditorKeys(isSave: (e: ReactKeyboardEvent, key: string) => boolean, finish: (keep: boolean) => void) {
  const s = useRef({ composing: false, escDown: false });
  return {
    onCompositionStart: () => { s.current.composing = true; },
    onCompositionEnd: () => { s.current.composing = false; },
    onKeyDown: (e: ReactKeyboardEvent) => {
      const key = keyOf(e);
      if (key === "Escape") s.current.escDown = true;
      if (e.nativeEvent.isComposing || s.current.composing) return;
      if (key === "Escape") { e.preventDefault(); e.stopPropagation(); finish(false); }
      else if (isSave(e, key)) { e.preventDefault(); finish(true); }
    },
    onKeyUp: (e: ReactKeyboardEvent) => {
      if (keyOf(e) === "Escape" && !s.current.escDown) finish(false);
      s.current.escDown = false;
    },
  };
}
