import * as stylex from "@stylexjs/stylex";
import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode, Ref } from "react";
import { floor } from "./floor";
import { GLYPH } from "./icons";
import { Link } from "./link";
import { color, part, size, space, type } from "./tokens.stylex";
import { sx } from "./sx";

export type BarProps = { crumb?: ReactNode; tools?: ReactNode; children?: ReactNode; hook?: string; xstyle?: stylex.StyleXStyles };

export function Bar({ crumb, tools, children, hook, xstyle }: BarProps) {
  return (
    <header data-ui="bar" {...sx(hook, s.bar, xstyle)}>
      {crumb}
      {children}
      {tools && <span {...stylex.props(s.right)}>{tools}</span>}
    </header>
  );
}

export function BarTitle({ xstyle, children }: { xstyle?: stylex.StyleXStyles; children: ReactNode }) {
  return <span {...stylex.props(s.title, xstyle)}>{children}</span>;
}

export function BarLink({ href, crumb, children }: { href: string; crumb?: boolean; children: ReactNode }) {
  return <Link href={href} {...stylex.props(s.link, crumb && s.crumb, crumb && s.crumbLink)}>{children}</Link>;
}

export function BarSep({ xstyle }: { xstyle?: stylex.StyleXStyles }) {
  return <span aria-hidden="true" {...stylex.props(s.sep, xstyle)}>›</span>;
}

export function BarCrumb({ children }: { children: ReactNode }) {
  return <span {...stylex.props(s.crumb)}>{children}</span>;
}

export type BarMoreProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "style" | "type" | "children">;

export function BarMore({ title = "More", ...rest }: BarMoreProps) {
  return <button type="button" data-ui="bar-more" aria-label={title} title={title} {...rest} {...stylex.props(floor.button, s.more)}>{GLYPH.more}</button>;
}

export type ScrollProps = Omit<HTMLAttributes<HTMLDivElement>, "className" | "style"> & { hook?: string; xstyle?: stylex.StyleXStyles; ref?: Ref<HTMLDivElement> };

export function Scroll({ hook, xstyle, ...rest }: ScrollProps) {
  return <div data-ui="scroll" {...rest} {...sx(hook, s.scroll, xstyle)} />;
}

export function Page({ board, hook, xstyle, ...rest }: ScrollProps & { board?: boolean }) {
  return <div data-ui="page" {...rest} {...sx(hook, s.page, board && s.board, xstyle)} />;
}

const s = stylex.create({
  link: { textDecorationLine: "none", color: { default: color["--text-3"], ":hover": color["--text-1"] } },
  sep: { color: color["--text-4"] },
  crumb: { minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
  crumbLink: { flexShrink: 0, maxWidth: "35%" },
  more: {
    justifyContent: "center",
    width: 28,
    height: 24,
    padding: 0,
    borderWidth: 0,
    color: { default: color["--text-3"], ":hover": color["--text-1"] },
    backgroundColor: { default: "transparent", ":hover": color["--bg-raised"] },
  },
  page: { paddingTop: space["--space-12"], paddingInline: space["--space-8"], paddingBottom: 120 },
  board: { display: "flex", flexDirection: "column", boxSizing: "border-box", height: "100%", paddingBottom: 0 },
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
