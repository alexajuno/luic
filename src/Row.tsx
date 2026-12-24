import * as stylex from "@stylexjs/stylex";
import { cloneElement, type AnchorHTMLAttributes, type HTMLAttributes, type MouseEvent, type ReactNode, type Ref } from "react";
import { IconButton } from "./IconButton";
import { floor } from "./floor";
import { GLYPH } from "./icons";
import { Link } from "./link";
import { sx } from "./sx";
import { color, motion, part, radius, shadow, space, type } from "./tokens.stylex";

export type RowProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "className" | "style"> & {
  href: string;
  hook?: string;
  focus?: boolean;
  selected?: boolean;
  context?: boolean;
  inTree?: boolean;
  nested?: boolean;
  sub?: boolean;
  card?: boolean;
  xstyle?: stylex.StyleXStyles;
  ref?: Ref<HTMLAnchorElement>;
};

export function Row({ hook, focus, selected, context, inTree, nested, sub, card, xstyle, ...rest }: RowProps) {
  const look = card
    ? [r.row, r.card, focus && r.cardFocus, selected && r.cardSelected]
    : [r.row, inTree && r.inTree, nested && r.nested, sub && r.sub, sub && nested && r.subNested, focus && r.focus,
      selected && (focus ? r.selectedFocus : r.selected), context && r.context];
  return <Link data-ui="row" {...rest} {...sx(hook, ...look, stylex.defaultMarker(), xstyle)} />;
}

export type RowIconProps = Omit<HTMLAttributes<HTMLSpanElement>, "className" | "style"> & { hook?: string; dim?: boolean; blank?: boolean; xstyle?: stylex.StyleXStyles };

export function RowIcon({ hook, dim, blank, xstyle, ...rest }: RowIconProps) {
  return <span data-ui="row-icon" {...rest} {...sx(hook, r.icon, blank && r.blank, dim && r.dim, xstyle)} />;
}

export function RowTitle({ hook, xstyle, children }: { hook?: string; xstyle?: stylex.StyleXStyles; children: ReactNode }) {
  return <span data-ui="row-title" {...sx(hook, r.title, xstyle)}>{children}</span>;
}

export function RowDate({ dim, xstyle, children }: { dim?: boolean; xstyle?: stylex.StyleXStyles; children: ReactNode }) {
  return <span {...stylex.props(r.date, dim && r.dim, xstyle)}>{children}</span>;
}

export function Spacer() {
  return <span {...stylex.props(r.spacer)} />;
}

export function TreeList({ nested, folded, hook, children }: { nested?: boolean; folded?: boolean; hook?: string; children: ReactNode }) {
  return <ul data-ui="tree-list" {...sx(hook, r.tree, nested && r.treeNested, folded && r.folded)}>{children}</ul>;
}

export type GroupHeadProps = Omit<HTMLAttributes<HTMLDivElement>, "className" | "style"> & {
  folded: boolean;
  toggle: (e: MouseEvent<HTMLButtonElement>) => void;
  toggleTip?: string;
  icon?: ReactNode;
  label: ReactNode;
  count: number;
  end?: ReactNode;
  add?: () => void;
  addLabel?: string;
  hook?: string;
  toggleHook?: string;
};

export function GroupHead({ folded, toggle, toggleTip, icon, label, count, end, add, addLabel = "Add", hook, toggleHook, ...rest }: GroupHeadProps) {
  return (
    <div data-ui="group-head" data-tip-raised="" {...rest} {...sx(hook, r.group)}>
      <button type="button" data-ui="group-toggle" aria-label={folded ? "Expand group" : "Collapse group"} title={toggleTip} data-tip-gap={toggleTip ? 12 : undefined} aria-expanded={!folded} onClick={toggle} {...sx(toggleHook, floor.button, r.toggle)}>
        {cloneElement(GLYPH.triangle, stylex.props(r.triangle, folded && r.triangleFolded))}
      </button>
      {icon}{label}<span {...stylex.props(r.count)}>{count}</span>
      {end !== undefined && <span {...stylex.props(r.end)}>{end}</span>}
      {add && <IconButton size="sm" xstyle={end === undefined && r.add} type="button" label={addLabel} onClick={add} icon={GLYPH.plus} />}
    </div>
  );
}

const r = stylex.create({
  row: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    height: part["--row-height"],
    paddingTop: 0,
    paddingRight: space["--space-16"],
    paddingBottom: 0,
    paddingLeft: space["--space-24"],
    textDecorationLine: "none",
    color: color["--text-1"],
    borderRadius: part["--row-radius"],
    fontWeight: part["--row-weight"],
    backgroundColor: { default: null, ":hover": color["--row-hover"] },
  },
  inTree: { position: "relative" },
  nested: { paddingLeft: space["--space-16"] },
  sub: { paddingLeft: space["--space-8"], height: 36 },
  subNested: { paddingLeft: space["--space-10"] },
  focus: { backgroundColor: color["--row-hover"] },
  selected: { backgroundColor: { default: color["--bg-selected"], ":hover": color["--bg-selected-hover"] } },
  selectedFocus: { backgroundColor: color["--bg-selected-hover"] },
  context: { color: color["--text-3"] },
  card: {
    flex: "none",
    flexDirection: "column",
    alignItems: "stretch",
    gap: space["--space-8"],
    height: "auto",
    paddingTop: space["--space-10"],
    paddingRight: space["--space-12"],
    paddingBottom: space["--space-10"],
    paddingLeft: space["--space-12"],
    borderRadius: radius["--radius-field"],
    backgroundColor: { default: color["--bg-card"], ":hover": color["--bg-hover"] },
    boxShadow: shadow["--shadow-card"],
    cursor: { default: "default", ":active": "grabbing" },
  },
  cardFocus: { backgroundColor: color["--bg-hover"] },
  cardSelected: { boxShadow: `inset 0 0 0 1px ${color["--accent"]}, ${shadow["--shadow-card"]}` },
  icon: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    flex: "none",
    width: 22,
    height: 22,
    marginBlock: 0,
    marginInline: -3,
    borderRadius: part["--row-icon-radius"],
    cursor: "pointer",
    backgroundColor: { default: null, ":hover": color["--bg-active"] },
  },
  blank: { cursor: "default", backgroundColor: { default: null, ":hover": "transparent" } },
  dim: { opacity: 0.5 },
  title: { fontWeight: type["--weight-medium"], overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
  date: { flex: "none", whiteSpace: "nowrap", fontSize: type["--font-size-xs"], color: color["--text-3"], minWidth: 44, textAlign: "right" },
  spacer: { flex: 1 },
  tree: { listStyle: "none", margin: 0, padding: 0 },
  treeNested: { marginLeft: 30, borderLeftWidth: 1, borderLeftStyle: "solid", borderLeftColor: color["--border-3"] },
  folded: { display: "none" },
  group: {
    display: "flex",
    alignItems: "center",
    gap: space["--space-8"],
    height: part["--group-height"],
    paddingTop: 0,
    paddingRight: space["--space-12"],
    paddingBottom: 0,
    paddingLeft: space["--space-8"],
    marginTop: part["--group-margin-top"],
    marginInline: 0,
    marginBottom: 0,
    borderRadius: part["--group-radius"],
    backgroundColor: color["--group-bg"],
    fontSize: type["--font-size-xs"],
    fontWeight: type["--weight-medium"],
  },
  count: { color: color["--text-3"], fontWeight: type["--weight-regular"] },
  end: { marginLeft: "auto", fontVariantNumeric: "tabular-nums", color: color["--text-2"] },
  toggle: {
    boxSizing: "border-box",
    width: 20,
    height: 20,
    padding: 2,
    marginRight: -2,
    justifyContent: "center",
    borderWidth: 0,
    borderRadius: radius["--radius-pill"],
    backgroundColor: { default: "transparent", ":hover": "transparent" },
    color: { default: color["--group-toggle"], ":hover": color["--text-2"] },
  },
  triangle: { transform: "rotate(90deg)", transitionProperty: "transform", transitionDuration: motion["--duration-state"] },
  triangleFolded: { transform: "none" },
  add: { marginLeft: "auto" },
});
