import * as stylex from "@stylexjs/stylex";
import type { HTMLAttributes, ReactNode, Ref } from "react";
import { media } from "./media.stylex";
import { color, motion, part, shadow, size, type } from "./tokens.stylex";

type DivProps = Omit<HTMLAttributes<HTMLDivElement>, "className" | "style">;

export function ComposerFrame({ inline, line, live, xstyle, ref, ...rest }: DivProps & { inline?: boolean; line?: boolean; live?: boolean; xstyle?: stylex.StyleXStyles; ref?: Ref<HTMLDivElement> }) {
  return <div data-ui="composer" ref={ref} {...rest} {...stylex.props(s.box, line && s.line, inline && s.inline, live && s.live, xstyle)} />;
}

export function ComposerText({ line, children, ...rest }: DivProps & { line?: boolean }) {
  return <div {...rest} {...stylex.props(s.text, line && s.textLine)}>{children}</div>;
}

export function ComposerFoot({ line, children }: { line?: boolean; children: ReactNode }) {
  return <div onMouseDown={(e) => e.preventDefault()} {...stylex.props(s.foot, line && s.footLine)}>{children}</div>;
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
    width: { default: `min(${size["--column"]}, calc(100% - 48px))`, [media.phone]: "calc(100% - 32px)" },
    marginTop: 0,
    marginInline: "auto",
    marginBottom: { default: 16, [media.phone]: 12 },
    paddingTop: { default: 10, [media.phone]: 16 },
    paddingRight: { default: 8, [media.phone]: 9 },
    paddingBottom: { default: 6, [media.phone]: 9 },
    paddingLeft: { default: 12, [media.phone]: 9 },
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: { default: color["--composer-border"], ":focus-within": color["--composer-focus"] },
    borderRadius: { default: part["--composer-radius"], [media.phone]: 28 },
    backgroundColor: color["--composer-bg"],
    boxShadow: { default: null, [media.phone]: shadow["--shadow-pop"], ":focus-within": { default: shadow["--composer-ring"], [media.phone]: shadow["--shadow-pop"] } },
    "--control-md": { default: null, [media.phone]: "36px" },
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
  line: { display: "flex", alignItems: "center", gap: 8, minHeight: 56, paddingTop: 0, paddingBottom: 0 },
  text: { position: "relative", paddingInline: { default: null, [media.phone]: 9 } },
  textLine: { flex: 1, minWidth: 0, paddingInline: 4 },
  footLine: { display: "contents" },
  foot: { display: "flex", alignItems: "center", gap: { default: 6, [media.phone]: 8 }, marginTop: { default: 6, [media.phone]: 10 } },
  spacer: { flex: 1 },
});
