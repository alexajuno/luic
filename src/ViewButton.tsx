import * as stylex from "@stylexjs/stylex";
import type { ButtonHTMLAttributes } from "react";
import { floor } from "./floor";
import { sx } from "./sx";
import { color, radius, shadow } from "./tokens.stylex";

export type ViewButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "style"> & { on?: boolean; hook?: string; xstyle?: stylex.StyleXStyles };

export function ViewButton({ on, hook, xstyle, ...rest }: ViewButtonProps) {
  return <button type="button" data-ui="view-button" aria-pressed={on} {...rest} {...sx(hook, floor.button, s.button, on && s.on, xstyle)} />;
}

const s = stylex.create({
  on: { backgroundColor: { default: color["--bg-active"], ":hover": color["--bg-active"] }, color: { default: color["--text-1"], ":hover": color["--text-1"] } },
  button: {
    position: "relative",
    width: 28,
    height: 28,
    padding: 0,
    justifyContent: "center",
    borderWidth: 0,
    borderRadius: radius["--radius-pill"],
    backgroundColor: { default: color["--btn"], ":hover": color["--btn-hover"] },
    color: { default: color["--text-3"], ":hover": color["--text-2"] },
    boxShadow: {
      default: `0 0 0 0.5px ${color["--ring-btn"]}, ${shadow["--shadow-panel"]}`,
      ":hover": `0 0 0 0.5px ${color["--ring-btn-hover"]}, ${shadow["--shadow-panel"]}`,
    },
  },
});
