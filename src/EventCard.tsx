import * as stylex from "@stylexjs/stylex";
import type { FormEvent, InputHTMLAttributes, ReactNode, Ref } from "react";
import { floor } from "./floor";
import { GLYPH } from "./icons";
import { TimeField } from "./TimeField";
import { clock } from "./TimeGrid";
import { color, radius, space, type } from "./tokens.stylex";

const DAY = 1440;

export function EventCard({ onSubmit, foot, fault, children }: { onSubmit?: () => void; foot?: ReactNode; fault?: string; children: ReactNode }) {
  const send = (e: FormEvent) => { e.preventDefault(); onSubmit?.(); };
  return (
    <form data-ui="event-card" onSubmit={send} {...stylex.props(s.card)}>
      <div {...stylex.props(s.body)}>{children}</div>
      {fault && <p role="alert" {...stylex.props(s.fault)}>{fault}</p>}
      {foot && <div {...stylex.props(s.foot)}>{foot}</div>}
    </form>
  );
}

export function EventName({ ref, ...rest }: Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "className" | "style"> & { ref?: Ref<HTMLInputElement> }) {
  return <input ref={ref} type="text" autoComplete="off" spellCheck={false} {...rest} {...stylex.props(s.name)} />;
}

export function EventWhen({ day, from, to, length, morning = 0, onChange, onDay, disabled }: {
  day: string; from: number; to: number; length: string; morning?: number; onChange?: (from: number, to: number) => void; onDay?: () => void; disabled?: boolean;
}) {
  const start = (minute: number) => { const at = minute < morning ? minute + DAY : minute; onChange!(at, at + to - from); };
  const end = (minute: number) => { let at = minute; while (at <= from) at += DAY; onChange!(from, at); };
  return (
    <div {...stylex.props(s.line)}>
      <span {...stylex.props(s.icon)}>{GLYPH.clock}</span>
      {onDay ? <button type="button" title="Change the day" disabled={disabled} onClick={onDay} {...stylex.props(floor.button, s.day, s.dayPick)}>{day}</button> : <span {...stylex.props(s.day)}>{day}</span>}
      {onChange ? <TimeField label="From" minute={from} onChange={start} disabled={disabled} /> : <span {...stylex.props(s.time)}>{clock(from)}</span>}
      <span aria-hidden="true" {...stylex.props(s.to)}>{GLYPH.right}</span>
      {onChange ? <TimeField label="To" minute={to} onChange={end} disabled={disabled} /> : <span {...stylex.props(s.time)}>{clock(to)}</span>}
      <span {...stylex.props(s.length)}>{length}</span>
    </div>
  );
}

export function EventLine({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return <div {...stylex.props(s.line)}><span {...stylex.props(s.icon)}>{icon}</span><span {...stylex.props(s.text)}>{children}</span></div>;
}

export const eventPop = stylex.create({ box: { width: 304, paddingBottom: 0 } });

const s = stylex.create({
  card: { fontFamily: type["--font"], fontSize: type["--font-size-sm"], fontVariantNumeric: "tabular-nums", color: color["--text-2"] },
  body: { display: "flex", flexDirection: "column", gap: space["--space-6"], paddingTop: space["--space-12"], paddingBottom: space["--space-10"], paddingInline: 14 },
  name: {
    boxSizing: "border-box", width: "100%", height: 28, margin: 0, padding: 0, borderWidth: 0, outlineStyle: "none", backgroundColor: "transparent", fontFamily: type["--font"], fontSize: 15, fontWeight: type["--weight-medium"], lineHeight: "28px",
    letterSpacing: "-0.01em", textOverflow: "ellipsis", color: color["--text-1"], "::placeholder": { color: color["--text-4"] },
  },
  line: { display: "flex", alignItems: "center", minHeight: 24, minWidth: 0, lineHeight: "24px" },
  icon: { flex: "none", display: "grid", marginRight: space["--space-8"], color: color["--text-4"] },
  text: { minWidth: 0, overflowWrap: "anywhere", color: color["--text-2"] },
  day: { marginRight: space["--space-4"], whiteSpace: "nowrap" },
  dayPick: {
    height: 24, marginLeft: -5, marginRight: 0, padding: "0 5px", borderWidth: 0, borderRadius: radius["--radius-control"], backgroundColor: { default: "transparent", ":hover": color["--bg-icon-hover"] },
    fontSize: type["--font-size-sm"], fontWeight: type["--weight-regular"], color: color["--text-1"],
  },
  time: { boxSizing: "content-box", paddingInline: 5, color: color["--text-1"] },
  to: { flex: "none", display: "grid", color: color["--text-4"] },
  length: { marginLeft: "auto", whiteSpace: "nowrap", color: color["--text-3"] },
  fault: { marginTop: 0, marginBottom: space["--space-10"], marginInline: 14, fontSize: type["--font-size-xs"], lineHeight: "16px", color: color["--danger"] },
  foot: {
    display: "flex", alignItems: "center", justifyContent: "space-between", gap: space["--space-8"], minHeight: 44, boxSizing: "border-box", paddingBlock: space["--space-8"], paddingLeft: 9, paddingRight: space["--space-8"],
    borderTopWidth: 1, borderTopStyle: "solid", borderTopColor: color["--hairline"],
  },
});
