import * as stylex from "@stylexjs/stylex";
import type { HTMLAttributes, ReactNode, Ref } from "react";
import { color, part, size, space, type } from "./tokens.stylex";

export type BarProps = { crumb?: ReactNode; tools?: ReactNode; children?: ReactNode; xstyle?: stylex.StyleXStyles };

export function Bar({ crumb, tools, children, xstyle }: BarProps) {
  return (
    <header data-ui="bar" {...stylex.props(s.bar, xstyle)}>
      {crumb}
      {children}
      {tools && <span {...stylex.props(s.right)}>{tools}</span>}
    </header>
  );
}

export function BarTitle({ xstyle, children }: { xstyle?: stylex.StyleXStyles; children: ReactNode }) {
  return <span {...stylex.props(s.title, xstyle)}>{children}</span>;
}

export type ScrollProps = Omit<HTMLAttributes<HTMLDivElement>, "className" | "style"> & { xstyle?: stylex.StyleXStyles; ref?: Ref<HTMLDivElement> };

export function Scroll({ xstyle, ...rest }: ScrollProps) {
  return <div data-ui="scroll" {...rest} {...stylex.props(s.scroll, xstyle)} />;
}

const s = stylex.create({
  bar: {
    display: "flex",
    alignItems: "center",
    gap: space["--space-8"],
    flex: "none",
    height: size["--row"],
    paddingInline: space["--space-16"],
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: color["--bar-edge"],
    fontWeight: type["--weight-medium"],
    color: color["--text-2"],
  },
  right: { display: "flex", alignItems: "center", gap: space["--space-8"], marginLeft: "auto" },
  title: {
    flex: "none",
    marginRight: space["--space-4"],
    fontFamily: type["--font-title"],
    fontSize: part["--bar-title-size"],
    fontWeight: part["--bar-title-weight"],
    letterSpacing: part["--bar-title-spacing"],
    color: color["--text-1"],
  },
  scroll: { flex: 1, minHeight: 0, overflow: "auto", scrollbarColor: `${color["--scrollbar"]} transparent`, scrollbarWidth: "thin" },
});
