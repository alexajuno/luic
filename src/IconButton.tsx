import * as stylex from "@stylexjs/stylex";
import { cloneElement, isValidElement, type ButtonHTMLAttributes, type ReactNode, type Ref } from "react";
import { media } from "./media.stylex";
import { join, sx } from "./sx";
import { color, motion, radius, size } from "./tokens.stylex";

export type IconButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "style" | "children"> & {
  label: string;
  icon: ReactNode;
  size?: "xs" | "sm" | "md";
  round?: boolean;
  on?: boolean;
  soft?: boolean;
  xstyle?: stylex.StyleXStyles;
  ref?: Ref<HTMLButtonElement>;
};

export function IconButton({ label, icon, size: sz = "md", round, on, soft, title, className, xstyle, ...rest }: IconButtonProps) {
  const p = stylex.props(styles.base, sizes[sz], round && styles.round, soft && styles.soft, on && styles.on, xstyle);
  return (
    <button data-ui="icon-button" aria-label={label} title={title ?? label} {...rest} className={join(p.className, className)} style={p.style}>
      {isValidElement<{ className?: string }>(icon) && icon.type === "svg" ? cloneElement(icon, sx(icon.props.className, styles.glyph, sz === "xs" && styles.glyphXs)) : icon}
    </button>
  );
}

const styles = stylex.create({
  base: {
    display: "inline-grid",
    placeItems: "center",
    flexShrink: 0,
    boxSizing: "border-box",
    padding: 0,
    borderWidth: 0,
    borderRadius: radius["--radius-control"],
    color: { default: color["--text-3"], ":hover:not(:disabled)": color["--text-1"] },
    backgroundColor: { default: "transparent", ":hover:not(:disabled)": color["--btn-ghost-hover"] },
    cursor: { default: "pointer", ":disabled": "default" },
    opacity: { default: null, ":disabled": 0.5 },
    outlineStyle: { default: null, ":focus-visible": "solid" },
    outlineWidth: { default: null, ":focus-visible": 1 },
    outlineColor: { default: null, ":focus-visible": color["--accent"] },
    outlineOffset: { default: null, ":focus-visible": 1 },
    transitionProperty: "background-color, color",
    transitionDuration: motion["--duration-quick"],
  },
  glyph: { width: { default: null, [media.phone]: size["--icon-sm"] }, height: { default: null, [media.phone]: size["--icon-sm"] } },
  glyphXs: { width: { default: null, [media.phone]: 16 }, height: { default: null, [media.phone]: 16 } },
  round: { borderRadius: radius["--radius-pill"] },
  soft: { backgroundColor: { default: color["--btn-soft"], ":hover:not(:disabled)": color["--btn-soft-hover"] } },
  on: {
    color: color["--text-1"],
    backgroundColor: { default: color["--btn-ghost-on"], ":hover:not(:disabled)": color["--btn-ghost-on"] },
  },
});

const sizes = stylex.create({
  xs: { width: size["--control-xs"], height: size["--control-xs"] },
  sm: { width: size["--control-sm"], height: size["--control-sm"] },
  md: { width: size["--control-md"], height: size["--control-md"] },
});
