import * as stylex from "@stylexjs/stylex";
import { cloneElement, type ButtonHTMLAttributes } from "react";
import { floor } from "./floor";
import { GLYPH } from "./icons";
import { color, motion, radius } from "./tokens.stylex";
import { sx } from "./sx";

export type FoldToggleProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "style" | "className" | "children"> & { open: boolean; label?: string; hook?: string };

export function FoldToggle({ open, hook, label = open ? "Collapse section" : "Expand section", ...rest }: FoldToggleProps) {
  return (
    <button type="button" data-ui="fold-toggle" aria-label={label} aria-expanded={open} {...rest} {...sx(hook, floor.button, s.toggle, stylex.defaultMarker())}>
      {cloneElement(GLYPH.triangle, stylex.props(s.triangle))}
    </button>
  );
}

export const foldHead = stylex.create({
  head: { position: "relative", cursor: "pointer" },
});

const s = stylex.create({
  toggle: {
    position: "absolute",
    left: -24,
    top: "50%",
    translate: "0 -50%",
    boxSizing: "border-box",
    justifyContent: "center",
    width: 20,
    height: 20,
    padding: 2,
    borderWidth: 0,
    borderRadius: radius["--radius-pill"],
    backgroundColor: "transparent",
    color: { default: color["--group-toggle"], ":hover": color["--text-2"], [stylex.when.ancestor(":hover")]: color["--text-2"] },
  },
  triangle: {
    transform: { default: "rotate(90deg)", [stylex.when.ancestor("[aria-expanded=\"false\"]")]: "none" },
    transitionProperty: "transform",
    transitionDuration: motion["--duration-state"],
  },
});
