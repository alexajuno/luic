import * as stylex from "@stylexjs/stylex";
import type { ButtonHTMLAttributes } from "react";
import { floor } from "./floor";
import { media } from "./media.stylex";
import { color, radius, shadow } from "./tokens.stylex";

export function FootPill({ left, ...rest }: Omit<ButtonHTMLAttributes<HTMLButtonElement>, "style" | "className"> & { left?: boolean }) {
  return <button type="button" data-ui="foot-pill" {...rest} {...stylex.props(floor.button, s.pill, left && s.left)} />;
}

const s = stylex.create({
  pill: {
    position: "absolute",
    bottom: "calc(100% + 12px)",
    left: "50%",
    zIndex: 2,
    transform: "translateX(-50%)",
    paddingBlock: 0,
    width: { default: null, [media.phone]: 40 },
    height: { default: null, [media.phone]: 40 },
    paddingRight: { default: 12, [media.phone]: 0 },
    paddingLeft: { default: 10, [media.phone]: 0 },
    justifyContent: "center",
    gap: { default: null, [media.phone]: 0 },
    borderRadius: { default: null, [media.phone]: radius["--radius-pill"] },
    fontSize: { default: null, [media.phone]: 0 },
    borderWidth: 0,
    boxShadow: {
      default: `0 0 0 0.5px ${color["--ring-btn"]}, ${shadow["--shadow-pop"]}`,
      ":hover": `0 0 0 0.5px ${color["--ring-btn-hover"]}, ${shadow["--shadow-pop"]}`,
    },
  },
  left: { left: { default: 12, [media.phone]: "50%" }, transform: { default: "none", [media.phone]: "translateX(-50%)" } },
});
