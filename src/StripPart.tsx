import * as stylex from "@stylexjs/stylex";
import { media } from "./media.stylex";
import type { ButtonHTMLAttributes, Ref } from "react";
import { color, motion, radius, space } from "./tokens.stylex";

export type StripPartProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "style" | "className"> & {
  on?: boolean;
  after?: boolean;
  wide?: boolean;
  ref?: Ref<HTMLButtonElement>;
};

export function StripPart({ on, after, wide, ...rest }: StripPartProps) {
  return <button data-ui="strip-part" type="button" {...rest} {...stylex.props(s.part, wide && s.wide, after && s.after, on && s.on)} />;
}

const s = stylex.create({
  part: {
    position: "relative",
    flex: "none",
    display: "inline-flex",
    alignItems: "center",
    gap: space["--space-6"],
    height: { default: 22, [media.phone]: 36 },
    minWidth: 0,
    paddingBlock: 0,
    paddingInline: { default: space["--space-6"], [media.phone]: space["--space-10"] },
    borderWidth: 0,
    borderRadius: radius["--radius-control"],
    fontFamily: "inherit",
    fontSize: "inherit",
    fontWeight: "inherit",
    lineHeight: "inherit",
    fontVariantNumeric: "inherit",
    whiteSpace: "nowrap",
    color: "inherit",
    backgroundColor: { default: "transparent", ":hover": color["--bg-hover"] },
    cursor: "pointer",
    transitionProperty: "background-color, color",
    transitionDuration: motion["--duration-quick"],
  },
  wide: { flex: "0 1 auto", gap: space["--space-8"] },
  after: {
    marginLeft: 9,
    "::before": {
      content: "\"\"",
      position: "absolute",
      left: -5,
      top: { default: 5, [media.phone]: 10 },
      bottom: { default: 5, [media.phone]: 10 },
      width: 1,
      backgroundColor: color["--border-2"],
    },
  },
  on: { color: color["--text-1"], backgroundColor: { default: color["--bg-active"], ":hover": color["--bg-active"] }, },
});
