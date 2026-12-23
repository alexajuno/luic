import * as stylex from "@stylexjs/stylex";
import type { ButtonHTMLAttributes } from "react";
import { floor } from "./floor";
import { color, shadow } from "./tokens.stylex";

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
    paddingRight: 12,
    paddingLeft: 10,
    borderWidth: 0,
    boxShadow: {
      default: `0 0 0 0.5px ${color["--ring-btn"]}, ${shadow["--shadow-pop"]}`,
      ":hover": `0 0 0 0.5px ${color["--ring-btn-hover"]}, ${shadow["--shadow-pop"]}`,
    },
  },
  left: { left: 12, transform: "none" },
});
