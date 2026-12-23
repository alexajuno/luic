import * as stylex from "@stylexjs/stylex";
import { cloneElement, type AnchorHTMLAttributes, type ReactElement, type ReactNode } from "react";
import { Link } from "./link";
import { media } from "./media.stylex";
import { sx } from "./sx";
import { color, part, radius, space, type } from "./tokens.stylex";

export function Side({ rail, children }: { rail?: boolean; children: ReactNode }) {
  return <aside data-ui="side" {...stylex.props(s.side, rail && s.rail)}>{children}</aside>;
}

export function SideRail({ at, children }: { at: number; children: ReactNode }) {
  return (
    <nav data-ui="side-rail" {...stylex.props(s.links, at >= 0 && dyn.at(at))}>
      {at >= 0 && <SideBridge />}
      {children}
    </nav>
  );
}

type Icon = ReactElement<{ className?: string }>;

export type NavItemProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "className" | "style"> & {
  href: string;
  here?: boolean;
  rail?: boolean;
  icon: Icon;
  xstyle?: stylex.StyleXStyles;
};

export function NavItem({ here, rail, icon, xstyle, children, ...rest }: NavItemProps) {
  return (
    <Link data-ui="nav-item" data-tip-side="right" aria-current={here ? "page" : undefined} {...rest} {...stylex.props(s.item, here && s.here, rail && s.itemRail, rail && here && s.hereRail, xstyle)}>
      {cloneElement(icon, sx(icon.props.className, s.icon, rail && here && s.iconHere))}{children}
    </Link>
  );
}

export function NavCount({ children }: { children: ReactNode }) {
  return <span {...stylex.props(s.count)}>{children}</span>;
}

export function NavLabel({ children }: { children: ReactNode }) {
  return <div {...stylex.props(s.label)}>{children}</div>;
}

export function NavTitle({ children }: { children: ReactNode }) {
  return <span data-tip-cut="" {...stylex.props(s.title)}>{children}</span>;
}

const REACH = 46, PAST = 1.5, TALL = 36, ROUND = 10, FLARE = 8;
const EDGE = (() => {
  const h = TALL + 2 * FLARE;
  return `M ${REACH} 0 A ${FLARE} ${FLARE} 0 0 1 ${REACH - FLARE} ${FLARE} L ${ROUND} ${FLARE} A ${ROUND} ${ROUND} 0 0 0 0 ${FLARE + ROUND} `
    + `L 0 ${h - FLARE - ROUND} A ${ROUND} ${ROUND} 0 0 0 ${ROUND} ${h - FLARE} L ${REACH - FLARE} ${h - FLARE} A ${FLARE} ${FLARE} 0 0 1 ${REACH} ${h}`;
})();

function SideBridge() {
  const h = TALL + 2 * FLARE;
  return (
    <svg {...stylex.props(s.bridge)} width={REACH + PAST} height={h} viewBox={`0 0 ${REACH + PAST} ${h}`} aria-hidden="true">
      <path d={`${EDGE} L ${REACH + PAST} ${h} L ${REACH + PAST} 0 Z`} {...stylex.props(s.bridgeFill)} />
      <path d={EDGE} strokeWidth="0.5" {...stylex.props(s.bridgeEdge)} />
    </svg>
  );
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
    paddingRight: space["--space-12"],
    overflowX: "visible",
    overflowY: "visible",
    scrollbarGutter: "auto",
  },
  links: { position: "relative", display: "flex", flexDirection: "column", gap: space["--space-10"], flex: "none" },
  bridge: {
    display: "block",
    position: "absolute",
    left: -6,
    top: -12,
    pointerEvents: "none",
    translate: `0 calc(var(--rail-at) * (28px + ${space["--space-10"]}))`,
    transitionProperty: { default: "translate", [media.still]: "none" },
    transitionDuration: { default: "0.18s", [media.still]: "0s" },
    transitionTimingFunction: "ease",
  },
  bridgeFill: { fill: color["--bg-panel"] },
  bridgeEdge: { fill: "none", stroke: color["--border-2"] },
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
  itemRail: { width: 28, boxSizing: "border-box", paddingRight: space["--space-6"], paddingLeft: space["--space-6"] },
  hereRail: {
    backgroundColor: { default: color["--rail-here"], ":hover": color["--rail-here-hover"] },
    borderRadius: part["--rail-here-radius"],
  },
  icon: { width: 16, height: 16, color: color["--text-3"] },
  iconHere: { color: color["--rail-here-icon"] },
  count: {
    position: "absolute",
    top: -3,
    right: -5,
    boxSizing: "border-box",
    minWidth: 15,
    height: 15,
    marginLeft: "auto",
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

const dyn = stylex.create({
  at: (n: number) => ({ "--rail-at": n }),
});
