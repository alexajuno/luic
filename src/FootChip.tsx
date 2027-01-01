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
    paddingRight: 6,
    paddingLeft: 8,
    borderRadius: radius["--radius-control"],
    backgroundColor: { default: "transparent", ":hover": color["--bg-icon-hover"] },
    fontSize: type["--font-size-xs"],
    color: { default: color["--text-3"], ":hover": color["--text-1"] },
    whiteSpace: "nowrap",
  },
  model: { flex: { default: "none", [media.phone]: "0 1 auto" }, minWidth: 0, overflow: "hidden", paddingRight: 8, paddingLeft: 8 },
  shrinks: { flex: "0 1 auto", minWidth: 0 },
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
