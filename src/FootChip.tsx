import * as stylex from "@stylexjs/stylex";
import { media } from "./media.stylex";
import type { ButtonHTMLAttributes } from "react";
import { floor } from "./floor";
import { color, radius, size, type } from "./tokens.stylex";

export type FootChipProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "style" | "className"> & {
  kind?: "model" | "shrinks";
  open?: boolean;
  raised?: boolean;
  xstyle?: stylex.StyleXStyles;
};

export function FootChip({ kind, open, raised, xstyle, ...rest }: FootChipProps) {
  return <button type="button" data-ui="foot-chip" {...rest} {...stylex.props(floor.button, s.chip, kind && s[kind], raised && s.raised, open && s.open, xstyle)} />;
}

const s = stylex.create({
  chip: {
    flex: "none",
    gap: 4,
    height: size["--control-md"],
    paddingBlock: 0,
    paddingRight: { default: 6, [media.phone]: 12 },
    paddingLeft: { default: 8, [media.phone]: 12 },
    borderRadius: { default: radius["--radius-control"], [media.phone]: radius["--radius-pill"] },
    backgroundColor: { default: "transparent", [media.phone]: color["--btn-soft"], ":hover": { default: color["--bg-icon-hover"], [media.phone]: color["--btn-soft"] } },
    fontSize: type["--font-size-xs"],
    color: { default: color["--text-3"], ":hover": color["--text-1"] },
    whiteSpace: "nowrap",
  },
  model: { flex: { default: "none", [media.phone]: "0 1 auto" }, minWidth: 0, overflow: "hidden", paddingRight: { default: 8, [media.phone]: 12 }, paddingLeft: { default: 8, [media.phone]: 12 } },
  shrinks: { flex: { default: "0 1 auto", [media.phone]: "0 99 auto" }, minWidth: 0 },
  raised: {
    paddingRight: 12,
    paddingLeft: 12,
    borderRadius: radius["--radius-bubble"],
    backgroundColor: { default: color["--btn"], ":hover": color["--bg-icon-hover"] },
    boxShadow: `0 0 0 0.5px ${color["--ring-btn"]}`,
    color: { default: color["--text-2"], ":hover": color["--text-1"] },
  },
  open: {
    backgroundColor: color["--chip-open"],
    color: color["--text-1"],
  },
});
