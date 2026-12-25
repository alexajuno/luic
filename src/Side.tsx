import * as stylex from "@stylexjs/stylex";
import { cloneElement, useRef, type AnchorHTMLAttributes, type KeyboardEvent, type PointerEvent, type ReactElement, type ReactNode } from "react";
import { Link } from "./link";
import { media } from "./media.stylex";
import { sx } from "./sx";
import { color, motion, part, radius, space, type } from "./tokens.stylex";

export function Side({ rail, hook, children }: { rail?: boolean; hook?: string; children: ReactNode }) {
  return <aside data-ui="side" {...sx(hook, s.side, rail && s.rail)}>{children}</aside>;
}

export function SideRail({ xstyle, children }: { xstyle?: stylex.StyleXStyles; children: ReactNode }) {
  return <nav data-ui="side-rail" {...stylex.props(s.links, xstyle)}>{children}</nav>;
}

export const RAIL = { narrow: 48, wide: 88 };

export type SideEdgeProps = { wide: boolean; label?: string; onWide: (wide: boolean) => void };

export function SideEdge({ wide, label = "Resize sidebar", onWide }: SideEdgeProps) {
  const held = useRef(false);
  const turn = (to: boolean) => { if (to !== wide) onWide(to); };
  function down(e: PointerEvent<HTMLDivElement>) {
    if (e.button !== 0) return;
    held.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
  }
  function move(e: PointerEvent<HTMLDivElement>) {
    if (held.current) turn(e.clientX - e.currentTarget.parentElement!.getBoundingClientRect().left >= (RAIL.narrow + RAIL.wide) / 2);
  }
  function key(e: KeyboardEvent) {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    turn(e.key === "ArrowRight");
  }
  const free = () => { held.current = false; };
  return (
    <div data-ui="side-edge" role="separator" aria-label={label} aria-orientation="vertical" aria-valuemin={RAIL.narrow} aria-valuemax={RAIL.wide}
      aria-valuenow={wide ? RAIL.wide : RAIL.narrow} tabIndex={0} onMouseDown={(e) => e.preventDefault()} onPointerDown={down} onPointerMove={move} onPointerUp={free} onLostPointerCapture={free} onKeyDown={key}
      {...stylex.props(s.edge, stylex.defaultMarker())}>
      <span {...stylex.props(s.line)} />
    </div>
  );
}

type Icon = ReactElement<{ className?: string }>;

export type NavItemProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "className" | "style"> & {
  href: string;
  here?: boolean;
  rail?: boolean;
  wide?: boolean;
  name?: string;
  icon: Icon;
  hook?: string;
  iconXstyle?: stylex.StyleXStyles;
  xstyle?: stylex.StyleXStyles;
};

export function NavItem({ here, rail, wide, name, icon, hook, iconXstyle, xstyle, children, ...rest }: NavItemProps) {
  return (
    <Link data-ui="nav-item" data-tip-side="right" aria-current={here ? "page" : undefined} aria-label={rail ? name : undefined} {...rest}
      {...sx(hook, s.item, here && s.here, rail && s.itemRail, rail && wide && s.itemWide, rail && here && s.hereRail, xstyle)}>
      {cloneElement(icon, sx(icon.props.className, s.icon, rail && s.iconRail, rail && wide && s.iconWide, iconXstyle))}
      {rail && name && <span {...stylex.props(s.under, wide && s.underWide)}><span {...stylex.props(s.name, wide && s.nameWide)}>{name}</span></span>}
      {children}
    </Link>
  );
}

export function NavCount({ xstyle, children }: { xstyle?: stylex.StyleXStyles; children: ReactNode }) {
  return <span {...stylex.props(s.count, xstyle)}>{children}</span>;
}

export function NavLabel({ children }: { children: ReactNode }) {
  return <div {...stylex.props(s.label)}>{children}</div>;
}

export function NavTitle({ hook, children }: { hook?: string; children: ReactNode }) {
  return <span data-tip-cut="" {...sx(hook, s.title)}>{children}</span>;
}

const s = stylex.create({
  side: {
    position: "fixed",
    top: 0,
    left: 0,
    bottom: part["--status-bar-h"],
    width: part["--side-w"],
    boxSizing: "border-box",
    paddingTop: space["--space-12"],
    paddingRight: space["--space-2"],
    paddingBottom: space["--space-12"],
    paddingLeft: space["--space-12"],
    overflowX: "hidden",
    overflowY: "auto",
    display: "flex",
    flexDirection: "column",
    gap: 1,
    scrollbarWidth: "thin",
    scrollbarColor: `${color["--scrollbar"]} transparent`,
    scrollbarGutter: "stable",
  },
  rail: {
    zIndex: 6,
    display: { default: "flex", [media.phone]: "none" },
    justifyContent: "center",
    paddingRight: space["--space-8"],
    paddingLeft: space["--space-8"],
    overflowX: "visible",
    overflowY: "visible",
    scrollbarGutter: "auto",
    transitionProperty: { default: "width", [media.still]: "none" },
    transitionDuration: motion["--duration-resize"],
    transitionTimingFunction: motion["--ease-resize"],
  },
  links: { display: "flex", flexDirection: "column", gap: space["--space-6"], flex: "none" },
  edge: {
    position: "absolute",
    top: 0,
    bottom: 0,
    right: -3.5,
    width: 7,
    cursor: "col-resize",
    touchAction: "none",
    outline: "none",
  },
  line: {
    position: "absolute",
    top: 20,
    bottom: space["--space-12"],
    left: 3,
    width: 1,
    backgroundColor: color["--border-3"],
    opacity: { default: 0, [stylex.when.ancestor(":hover")]: 1, [stylex.when.ancestor(":active")]: 1, [stylex.when.ancestor(":focus-visible")]: 1 },
    transitionProperty: "opacity",
    transitionDuration: motion["--duration-resize"],
    transitionDelay: { default: "0s", [stylex.when.ancestor(":hover")]: motion["--duration-quick"] },
  },
  item: {
    position: "relative",
    display: "flex",
    alignItems: "center",
    gap: space["--space-8"],
    height: 28,
    paddingBlock: 0,
    paddingRight: 9,
    paddingLeft: space["--space-6"],
    borderRadius: radius["--radius-field"],
    backgroundColor: { default: "transparent", ":hover": color["--bg-side-hover"] },
    color: { default: color["--text-3"], ":hover": color["--text-2"] },
    fontWeight: type["--weight-medium"],
    textDecorationLine: "none",
    whiteSpace: "nowrap",
  },
  here: {
    backgroundColor: { default: color["--bg-active"], ":hover": color["--bg-active"] },
    color: { default: color["--text-1"], ":hover": color["--text-1"] },
  },
  itemRail: {
    flexDirection: "column",
    justifyContent: "center",
    gap: 0,
    height: 32,
    paddingRight: 0,
    paddingLeft: 0,
    borderRadius: part["--rail-here-radius"],
    color: { default: color["--text-3"], ":hover": color["--text-1"] },
    transitionProperty: { default: "height, border-radius", [media.still]: "none" },
    transitionDuration: motion["--duration-resize"],
    transitionTimingFunction: motion["--ease-resize"],
  },
  itemWide: { height: 48, borderRadius: part["--rail-wide-radius"] },
  hereRail: {
    backgroundColor: { default: color["--rail-here"], ":hover": color["--rail-here-hover"] },
    color: { default: color["--rail-here-icon"], ":hover": color["--rail-here-icon"] },
  },
  icon: { width: 16, height: 16, color: color["--text-3"] },
  iconRail: {
    flex: "none",
    width: 14,
    height: 14,
    color: "inherit",
    transitionProperty: { default: "width, height", [media.still]: "none" },
    transitionDuration: motion["--duration-resize"],
    transitionTimingFunction: motion["--ease-resize"],
  },
  iconWide: { width: 18, height: 18 },
  under: {
    display: "block",
    flex: "none",
    maxHeight: 0,
    overflowX: "visible",
    overflowY: "clip",
    transitionProperty: { default: "max-height, margin-top", [media.still]: "none" },
    transitionDuration: motion["--duration-resize"],
    transitionTimingFunction: motion["--ease-resize"],
  },
  underWide: { maxHeight: 16, marginTop: space["--space-4"] },
  name: {
    display: "block",
    maxWidth: 32,
    overflow: "hidden",
    textOverflow: "ellipsis",
    fontSize: 11,
    lineHeight: "13px",
    opacity: 0,
    filter: "blur(2px)",
    transform: "translateY(2px)",
    transitionProperty: { default: "opacity, transform, filter, max-width", [media.still]: "none" },
    transitionDuration: `${motion["--duration-quick"]}, ${motion["--duration-quick"]}, ${motion["--duration-quick"]}, 0s`,
    transitionDelay: `0s, 0s, 0s, ${motion["--duration-quick"]}`,
    transitionTimingFunction: motion["--ease-slide"],
  },
  nameWide: {
    maxWidth: 68,
    opacity: 1,
    filter: "none",
    transform: "none",
    transitionDuration: `${motion["--duration-resize"]}, ${motion["--duration-resize"]}, ${motion["--duration-resize"]}, 0s`,
    transitionDelay: "0.08s, 0.08s, 0.08s, 0s",
  },
  count: {
    position: "absolute",
    top: 0,
    left: "calc(50% + 3px)",
    boxSizing: "border-box",
    minWidth: 15,
    height: 15,
    paddingBlock: 0,
    paddingInline: space["--space-4"],
    borderRadius: radius["--radius-pill"],
    backgroundColor: color["--accent"],
    fontFamily: type["--font"],
    fontSize: 10,
    fontWeight: type["--weight-medium"],
    lineHeight: "15px",
    color: color["--on-accent"],
    textAlign: "center",
  },
  label: {
    display: "flex",
    alignItems: "center",
    height: 28,
    paddingTop: space["--space-12"],
    paddingInline: space["--space-6"],
    paddingBottom: 0,
    fontSize: type["--font-size-xs"],
    fontWeight: type["--weight-medium"],
    color: color["--text-3"],
  },
  title: { overflow: "hidden", textOverflow: "ellipsis" },
});
