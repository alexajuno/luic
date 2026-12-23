import * as stylex from "@stylexjs/stylex";
import { type ChangeEvent, useEffect, useLayoutEffect, useRef, useState } from "react";
import { useEditorKeys } from "./keys";
import { color, part, type } from "./tokens.stylex";

export function Title({ title, save, label = "Title", line = false, onEditing, xstyle }: {
  title: string; save: (title: string) => unknown; label?: string; line?: boolean; onEditing?: (on: boolean) => void; xstyle?: stylex.StyleXStyles;
}) {
  const [value, setValue] = useState(title);
  const box = useRef<HTMLTextAreaElement & HTMLInputElement>(null);
  const done = useRef(true);
  useEffect(() => { if (done.current) setValue(title); }, [title]);
  useLayoutEffect(() => {
    const el = box.current;
    if (!el || line) return;
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight}px`;
  });
  function finish(keep: boolean) {
    if (done.current) return;
    done.current = true;
    onEditing?.(false);
    const next = value.trim().replace(/\s+/g, " ");
    if (keep && next && next !== title) save(next);
    else setValue(title);
    box.current?.blur();
  }
  const keys = useEditorKeys((_e, k) => k === "Enter", finish);
  const props = {
    ref: box, value, "aria-label": label, spellCheck: false,
    onChange: (e: ChangeEvent<HTMLTextAreaElement | HTMLInputElement>) => setValue(e.target.value.replace(/\n/g, " ")),
    onFocus: () => { done.current = false; onEditing?.(true); }, onBlur: () => finish(true), ...keys,
  };
  return line
    ? <input {...props} {...stylex.props(s.title, s.line, xstyle)} title="Rename" />
    : <textarea rows={1} {...props} {...stylex.props(s.title, xstyle)} />;
}

const s = stylex.create({
  title: {
    display: "block",
    boxSizing: "border-box",
    width: "100%",
    marginTop: 0,
    marginInline: 0,
    marginBottom: 16,
    padding: 0,
    borderWidth: 0,
    outline: "none",
    backgroundColor: "transparent",
    resize: "none",
    overflow: "hidden",
    fontFamily: type["--font-title"],
    fontSize: type["--font-size-2xl"],
    fontWeight: type["--weight-semibold"],
    lineHeight: 1.3,
    letterSpacing: part["--issue-title-spacing"],
    color: color["--text-1"],
  },
  line: { marginBottom: 0, fontSize: type["--font-size-sm"], fontWeight: type["--weight-medium"], letterSpacing: "normal", textOverflow: "ellipsis" },
});
