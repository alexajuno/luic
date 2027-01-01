import * as stylex from "@stylexjs/stylex";
import type { ButtonHTMLAttributes } from "react";
import { floor } from "./floor";
import { media } from "./media.stylex";
import { color, shadow, size, space, type } from "./tokens.stylex";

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
    width: { default: "auto", [media.phone]: 40 },
    height: { default: size["--control-md"], [media.phone]: 40 },
    paddingRight: { default: 12, [media.phone]: 0 },
    paddingLeft: { default: 10, [media.phone]: 0 },
    justifyContent: "center",
    gap: { default: space["--space-6"], [media.phone]: 0 },
    fontSize: { default: type["--font-size-xs"], [media.phone]: 0 },
    borderWidth: 0,
    boxShadow: {
      default: `0 0 0 0.5px ${color["--ring-btn"]}, ${shadow["--shadow-pop"]}`,
      ":hover": `0 0 0 0.5px ${color["--ring-btn-hover"]}, ${shadow["--shadow-pop"]}`,
    },
  },
  left: { left: { default: 12, [media.phone]: "50%" }, transform: { default: "none", [media.phone]: "translateX(-50%)" } },
});
