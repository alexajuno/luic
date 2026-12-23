import * as stylex from "@stylexjs/stylex";
import type { HTMLAttributes, ReactNode } from "react";
import { color, part, radius, shadow, space, type } from "./tokens.stylex";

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

const s = stylex.create({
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
  0: { backgroundColor: color["--label-chip-bg-0"], color: { default: color["--label-chip-text-0"], ":hover": color["--label-chip-hover"] } },
  1: { backgroundColor: color["--label-chip-bg-1"], color: { default: color["--label-chip-text-1"], ":hover": color["--label-chip-hover"] } },
  2: { backgroundColor: color["--label-chip-bg-2"], color: { default: color["--label-chip-text-2"], ":hover": color["--label-chip-hover"] } },
  3: { backgroundColor: color["--label-chip-bg-3"], color: { default: color["--label-chip-text-3"], ":hover": color["--label-chip-hover"] } },
  4: { backgroundColor: color["--label-chip-bg-4"], color: { default: color["--label-chip-text-4"], ":hover": color["--label-chip-hover"] } },
  5: { backgroundColor: color["--label-chip-bg-5"], color: { default: color["--label-chip-text-5"], ":hover": color["--label-chip-hover"] } },
  6: { backgroundColor: color["--label-chip-bg-6"], color: { default: color["--label-chip-text-6"], ":hover": color["--label-chip-hover"] } },
  7: { backgroundColor: color["--label-chip-bg-7"], color: { default: color["--label-chip-text-7"], ":hover": color["--label-chip-hover"] } },
});
