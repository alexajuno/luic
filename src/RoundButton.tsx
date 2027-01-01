import * as stylex from "@stylexjs/stylex";
import { cloneElement, type ButtonHTMLAttributes, type ReactElement } from "react";
import { floor } from "./floor";
import { media } from "./media.stylex";
import { sx } from "./sx";
import { color, part, size } from "./tokens.stylex";

export function RoundButton({ kind, small, icon, children, ...rest }: Omit<ButtonHTMLAttributes<HTMLButtonElement>, "style" | "className"> & { kind: "send" | "stop" | "ghost"; small?: boolean; icon: ReactElement<{ className?: string }> }) {
  return (
    <button type="button" data-ui="round-button" {...rest} {...stylex.props(floor.button, s.round, s[kind], small && s.small)}>
      {kind === "stop" ? icon : cloneElement(icon, sx(icon.props.className, s.glyph))}
      {children}
    </button>
  );
}

const fade = stylex.keyframes({ from: { opacity: 0 }, to: { opacity: 1 } });

const s = stylex.create({
  round: { flex: "none", width: size["--control-md"], padding: 0, justifyContent: "center", borderRadius: part["--round-radius"] },
  small: { width: size["--control-sm"], height: size["--control-sm"] },
  glyph: { width: size["--icon-sm"], height: size["--icon-sm"] },
  send: {
    position: "relative",
    backgroundColor: { default: color["--btn-soft"], [media.phone]: color["--text-1"], ":not(:disabled):hover": { default: color["--btn-soft-hover"], [media.phone]: color["--text-1"] }, ":disabled": { default: "transparent", [media.phone]: color["--btn-soft"] } },
    color: { default: color["--text-3"], [media.phone]: color["--bg-panel"], ":not(:disabled):hover": { default: color["--text-1"], [media.phone]: color["--bg-panel"] }, ":disabled": { default: color["--text-3"], [media.phone]: color["--text-3"] } },
  },
  stop: {
    backgroundColor: { default: color["--btn-hover"], [media.phone]: color["--text-1"] },
    color: { default: color["--text-1"], [media.phone]: color["--bg-panel"] },
    animationName: fade,
    animationDuration: "0.15s",
    animationTimingFunction: "ease",
  },
  ghost: {
    backgroundColor: { default: "transparent", ":hover": color["--btn-ghost-hover"] },
    color: { default: color["--text-3"], ":hover": color["--text-1"] },
  },
});
