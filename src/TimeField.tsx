import * as stylex from "@stylexjs/stylex";
import { type KeyboardEvent, useState } from "react";
import { clock } from "./TimeGrid";
import { color, motion, radius, type } from "./tokens.stylex";

export type TimeFieldProps = { label: string; minute: number; onChange: (minute: number) => void; step?: number; disabled?: boolean };

const DAY = 1440;

export function minuteIn(text: string): number | null {
  const found = /^\s*(\d{1,2})[:.h]?(\d{2})?\s*$/.exec(text), hour = Number(found?.[1]), minute = Number(found?.[2] ?? 0);
  return found && hour <= 24 && minute < 60 ? (hour * 60 + minute) % DAY : null;
}

export function TimeField({ label, minute, onChange, step = 15, disabled }: TimeFieldProps) {
  const [typed, setTyped] = useState<string | null>(null);
  const put = (to: number) => { if (to !== minute % DAY) onChange(to); };
  const settle = () => {
    const to = typed === null ? null : minuteIn(typed);
    setTyped(null);
    if (to !== null) put(to);
  };
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Enter") return settle();
    if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return;
    e.preventDefault();
    const from = (typed === null ? null : minuteIn(typed)) ?? minute % DAY;
    setTyped(null);
    put((from + (e.key === "ArrowUp" ? step : -step) + DAY) % DAY);
  };
  return (
    <input data-ui="time-field" type="text" inputMode="numeric" autoComplete="off" aria-label={label} disabled={disabled} value={typed ?? clock(minute)}
      onChange={(e) => setTyped(e.target.value)} onFocus={(e) => e.target.select()} onBlur={settle} onKeyDown={onKeyDown} {...stylex.props(s.field)} />
  );
}

const s = stylex.create({
  field: {
    boxSizing: "content-box", width: "5ch", height: 24, margin: 0, paddingBlock: 0, paddingInline: 5, borderWidth: 0, borderRadius: radius["--radius-control"], outlineStyle: "none",
    backgroundColor: { default: "transparent", ":hover": color["--bg-hover"], ":focus": color["--bg-active"] }, fontFamily: type["--font"], fontSize: "inherit", fontWeight: "inherit", fontVariantNumeric: "tabular-nums",
    textAlign: "center", color: color["--text-1"], cursor: { default: "pointer", ":focus": "text" }, transitionProperty: "background-color", transitionDuration: motion["--duration-quick"],
  },
});
