import * as stylex from "@stylexjs/stylex";
import { cloneElement, type ButtonHTMLAttributes, type HTMLAttributes, type ReactElement, type ReactNode } from "react";
import { period, periodLabel } from "./dates";
import { floor } from "./floor";
import { GLYPH } from "./icons";
import { media } from "./media.stylex";
import { cls, join, sx } from "./sx";
import { color, part, radius, shadow, size, space, type } from "./tokens.stylex";

export type Hue = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7;

export function LabelDot({ hue }: { hue: Hue }) {
  return <span {...stylex.props(s.dot, dots[hue])} />;
}

export type LabelChipProps = Omit<HTMLAttributes<HTMLSpanElement>, "className" | "style"> & { hue: Hue };

export function LabelChip({ hue, children, ...rest }: LabelChipProps) {
  return (
    <span data-ui="label-chip" {...rest} {...stylex.props(s.label, hues[hue])}>
      <LabelDot hue={hue} /><span {...stylex.props(s.labelText)}>{children}</span>
    </span>
  );
}

export function Pill({ xstyle, children }: { xstyle?: stylex.StyleXStyles; children: ReactNode }) {
  return <span data-ui="pill" {...stylex.props(s.pill, xstyle)}>{children}</span>;
}

export type FieldChipProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "style" | "type"> & {
  icon?: ReactElement<{ className?: string }>;
  unset?: boolean;
  hook?: string;
  look?: "plain" | "filled" | "quiet" | "search";
};

export function FieldChip({ icon, unset, hook, look = "plain", children, ...rest }: FieldChipProps) {
  return (
    <button type="button" data-ui="field-chip" {...rest} {...sx(hook, floor.button, s.field, unset && s.unset, look === "filled" && s.filled, look === "quiet" && s.quiet, look === "search" && s.search)}>
      {icon && <span {...stylex.props(s.fieldIcon)}>{icon.type === "svg" ? cloneElement(icon, { className: join(icon.props.className, cls(s.fieldGlyph)) }) : icon}</span>}
      {typeof children === "string" ? <span {...stylex.props(s.labelText)}>{children}</span> : children}
    </button>
  );
}

const DAY = 86_400_000;

export type DueAt = "row" | "chips" | "prop";

export function DueChip({ due, closed, at = "chips" }: { due: string; closed?: boolean; at?: DueAt }) {
  const start = period(due)?.start;
  if (!start) return null;
  const now = new Date(), days = Math.round((start.getTime() - new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime()) / DAY);
  const tone = closed ? null : days <= 0 ? "late" : days <= 7 ? "soon" : null;
  const tip = days === 0 ? "Due today" : days > 0 ? `Due in ${days} day${days === 1 ? "" : "s"}` : `${-days} day${days === -1 ? "" : "s"} overdue`;
  return (
    <span data-ui="due-chip" title={`Due ${periodLabel(due)}: ${tip}`} {...stylex.props(s.due, s[at], tone === "late" && s.late)}>
      {cloneElement(GLYPH.calendar, { className: cls(s.dueGlyph, tone === "soon" && s.soonGlyph, tone === "late" && s.late) })}
      <span>{periodLabel(due)}</span>
    </span>
  );
}

const s = stylex.create({
  field: {
    height: size["--control-sm"],
    gap: space["--space-4"],
    maxWidth: 260,
    paddingTop: 0,
    paddingRight: space["--space-8"],
    paddingBottom: 0,
    paddingLeft: space["--space-6"],
    borderWidth: "0.5px",
    borderStyle: "solid",
    borderColor: color["--border-3"],
    borderRadius: radius["--radius-pill"],
    backgroundColor: { default: "transparent", ":hover": color["--bg-active"] },
    fontFamily: type["--font"],
    fontSize: type["--font-size-xs"],
    fontWeight: type["--weight-medium"],
    lineHeight: "normal",
    color: color["--text-2"],
    outlineStyle: { default: null, ":focus-visible": "solid" },
    outlineWidth: { default: null, ":focus-visible": 1 },
    outlineColor: { default: null, ":focus-visible": color["--accent"] },
    outlineOffset: { default: null, ":focus-visible": 1 },
  },
  unset: { color: color["--text-3"] },
  filled: {
    borderColor: "transparent",
    backgroundColor: { default: color["--bg-raised"], ":hover": color["--bg-active"] },
  },
  quiet: {
    flex: "none",
    height: { default: size["--control-sm"], [media.phone]: size["--control-md"] },
    marginLeft: -5,
    paddingRight: 5,
    paddingLeft: 5,
    borderColor: "transparent",
    backgroundColor: { default: "transparent", ":hover": color["--btn-ghost-hover"] },
  },
  search: {
    flex: "none",
    borderColor: color["--border-tip"],
    backgroundColor: { default: color["--bg-cmd-on"], ":hover": color["--bg-cmd-on"] },
    color: color["--text-cmd-on"],
  },
  fieldIcon: { display: "contents", color: color["--text-3"] },
  fieldGlyph: { width: 14, height: 14 },
  due: {
    display: "inline-flex",
    alignItems: "center",
    gap: space["--space-6"],
    borderRadius: radius["--radius-pill"],
    fontSize: type["--font-size-xs"],
    color: color["--text-2"],
    whiteSpace: "nowrap",
  },
  row: { height: part["--due-chip-row-height"], padding: part["--due-chip-row-padding"], boxShadow: shadow["--chip-ring"] },
  chips: { height: 22, padding: "0 8px 0 6px", boxShadow: `inset 0 0 0 0.5px ${color["--border-3"]}` },
  prop: { height: "auto", padding: 0, boxShadow: "none", fontSize: type["--font-size-sm"] },
  dueGlyph: { width: 14, height: 14, color: color["--text-3"] },
  soonGlyph: { color: color["--state-waiting"] },
  late: { color: color["--late"] },
  dot: { display: part["--label-dot-display"], flex: "none", width: 9, height: 9, borderRadius: "50%" },
  label: {
    display: "inline-flex",
    alignItems: "center",
    gap: space["--space-6"],
    flex: "none",
    maxWidth: 200,
    height: part["--label-chip-height"],
    padding: part["--label-chip-padding"],
    borderRadius: part["--label-chip-radius"],
    boxShadow: shadow["--chip-ring"],
    fontSize: type["--font-size-xs"],
    fontWeight: part["--label-chip-weight"],
    whiteSpace: "nowrap",
    cursor: "default",
  },
  labelText: { overflow: "hidden", textOverflow: "ellipsis" },
  pill: {
    display: "inline-flex",
    alignItems: "center",
    gap: space["--space-6"],
    height: 22,
    paddingBlock: 0,
    paddingInline: space["--space-8"],
    borderRadius: radius["--radius-pill"],
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: color["--border-3"],
    backgroundColor: color["--bg-panel"],
    color: color["--text-3"],
    fontSize: type["--font-size-xs"],
    whiteSpace: "nowrap",
  },
});

const dots = stylex.create({
  0: { backgroundColor: color["--label-0"] },
  1: { backgroundColor: color["--label-1"] },
  2: { backgroundColor: color["--label-2"] },
  3: { backgroundColor: color["--label-3"] },
  4: { backgroundColor: color["--label-4"] },
  5: { backgroundColor: color["--label-5"] },
  6: { backgroundColor: color["--label-6"] },
  7: { backgroundColor: color["--label-7"] },
});

const hues = stylex.create({
  0: { backgroundColor: color["--label-chip-bg-0"], color: { default: color["--label-chip-text-0"], ":hover": `var(--label-chip-hover, ${color["--label-chip-text-0"]})` } },
  1: { backgroundColor: color["--label-chip-bg-1"], color: { default: color["--label-chip-text-1"], ":hover": `var(--label-chip-hover, ${color["--label-chip-text-1"]})` } },
  2: { backgroundColor: color["--label-chip-bg-2"], color: { default: color["--label-chip-text-2"], ":hover": `var(--label-chip-hover, ${color["--label-chip-text-2"]})` } },
  3: { backgroundColor: color["--label-chip-bg-3"], color: { default: color["--label-chip-text-3"], ":hover": `var(--label-chip-hover, ${color["--label-chip-text-3"]})` } },
  4: { backgroundColor: color["--label-chip-bg-4"], color: { default: color["--label-chip-text-4"], ":hover": `var(--label-chip-hover, ${color["--label-chip-text-4"]})` } },
  5: { backgroundColor: color["--label-chip-bg-5"], color: { default: color["--label-chip-text-5"], ":hover": `var(--label-chip-hover, ${color["--label-chip-text-5"]})` } },
  6: { backgroundColor: color["--label-chip-bg-6"], color: { default: color["--label-chip-text-6"], ":hover": `var(--label-chip-hover, ${color["--label-chip-text-6"]})` } },
  7: { backgroundColor: color["--label-chip-bg-7"], color: { default: color["--label-chip-text-7"], ":hover": `var(--label-chip-hover, ${color["--label-chip-text-7"]})` } },
});
