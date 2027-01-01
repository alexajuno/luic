import * as stylex from "@stylexjs/stylex";
import type { HTMLAttributes, ReactNode, Ref } from "react";
import { media } from "./media.stylex";
import { color, motion, part, shadow, size, type } from "./tokens.stylex";

type DivProps = Omit<HTMLAttributes<HTMLDivElement>, "className" | "style">;

export function ComposerFrame({ inline, live, xstyle, ref, ...rest }: DivProps & { inline?: boolean; live?: boolean; xstyle?: stylex.StyleXStyles; ref?: Ref<HTMLDivElement> }) {
  return <div data-ui="composer" ref={ref} {...rest} {...stylex.props(s.box, inline && s.inline, live && s.live, xstyle)} />;
}

export function ComposerText({ children, ...rest }: DivProps) {
  return <div {...rest} {...stylex.props(s.text)}>{children}</div>;
}

export function ComposerFoot({ children }: { children: ReactNode }) {
  return <div onMouseDown={(e) => e.preventDefault()} {...stylex.props(s.foot)}>{children}</div>;
}

export function ComposerSpacer() {
  return <span {...stylex.props(s.spacer)} />;
}

export const composerArea = stylex.create({
  area: {
    position: "relative",
    display: "block",
    width: "100%",
    minHeight: "1.5em",
    maxHeight: 240,
    boxSizing: "border-box",
    padding: 0,
    borderWidth: 0,
    outlineStyle: "none",
    resize: "none",
    fieldSizing: "content",
    backgroundColor: "transparent",
    fontFamily: type["--font"],
    fontSize: type["--font-size-md"],
    fontWeight: type["--weight-regular"],
    lineHeight: 1.5,
    color: color["--text-1"],
    "::placeholder": { color: color["--text-4"] },
  },
});

const s = stylex.create({
  box: {
    position: "relative",
    zIndex: 1,
    flex: "none",
    boxSizing: "border-box",
    width: { default: `min(${size["--column"]}, calc(100% - 48px))`, [media.phone]: "calc(100% - 16px)" },
    marginTop: 0,
    marginInline: "auto",
    marginBottom: { default: 16, [media.phone]: 8 },
    paddingTop: 10,
    paddingRight: 8,
    paddingBottom: 6,
    paddingLeft: 12,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: { default: color["--composer-border"], ":focus-within": color["--composer-focus"] },
    borderRadius: part["--composer-radius"],
    backgroundColor: color["--composer-bg"],
    boxShadow: { default: null, ":focus-within": shadow["--composer-ring"] },
    transitionProperty: "border-color, box-shadow",
    transitionDuration: motion["--duration-state"],
  },
  live: {
    borderColor: color["--danger"],
    boxShadow: shadow["--composer-live-ring"],
    transitionDuration: "0.3s",
    transitionTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)",
  },
  inline: { width: "auto", marginTop: 0, marginInline: 0, marginBottom: 0 },
  text: { position: "relative" },
  foot: { display: "flex", alignItems: "center", gap: 6, marginTop: 6 },
  spacer: { flex: 1 },
});
