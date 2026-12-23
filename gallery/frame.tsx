import * as stylex from "@stylexjs/stylex";
import { type ReactNode, useLayoutEffect, useRef, useState } from "react";
import { media } from "../src/media.stylex";
import { color, space, type } from "../src/tokens.stylex";

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return <section id={title.toLowerCase().replace(/\W+/g, "-")} {...stylex.props(s.section)}><h2 {...stylex.props(s.head)}>{title}</h2>{children}</section>;
}

export function Line({ name, children }: { name: string; children: ReactNode }) {
  return <div {...stylex.props(s.line)}><span {...stylex.props(s.name, s.lead)}>{name}</span>{children}</div>;
}

export function Named({ name, children }: { name: string; children: ReactNode }) {
  return <span {...stylex.props(s.token)}>{children}<span {...stylex.props(s.name)}>{name}</span></span>;
}

export function Token({ name, children }: { name: string; children?: ReactNode }) {
  const at = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState("");
  useLayoutEffect(() => { setValue(getComputedStyle(at.current!).getPropertyValue(name).trim()); }, [name]);
  return (
    <span ref={at} {...stylex.props(s.token)}>
      {children}
      <span {...stylex.props(s.words)}><span {...stylex.props(s.name)}>{name}</span><span title={value} {...stylex.props(s.value)}>{value}</span></span>
    </span>
  );
}

export function Grid({ children }: { children: ReactNode }) {
  return <div {...stylex.props(s.grid)}>{children}</div>;
}

export function Column({ width = 360, children }: { width?: number; children: ReactNode }) {
  return <div {...stylex.props(s.column, dyn.width(width))}>{children}</div>;
}

export const place = stylex.create({
  still: { position: "relative", zIndex: "auto", top: "auto", right: "auto", bottom: "auto", left: "auto", transform: "none", flexShrink: 0 },
});

const dyn = stylex.create({ width: (v: number) => ({ width: v }) });

const s = stylex.create({
  section: { marginBottom: 40, scrollMarginTop: space["--space-24"] },
  head: { marginTop: 0, marginInline: 0, marginBottom: space["--space-12"], fontSize: type["--font-size-lg"], fontWeight: type["--weight-semibold"], color: color["--text-1"] },
  line: { display: "flex", flexWrap: "wrap", alignItems: "center", gap: space["--space-8"], minHeight: 40 },
  lead: { width: { default: 80, [media.phone]: "100%" }, marginTop: { default: 0, [media.phone]: space["--space-8"] } },
  name: { fontSize: type["--font-size-xs"], color: color["--text-3"], whiteSpace: "nowrap" },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", columnGap: space["--space-16"] },
  token: { display: "flex", alignItems: "center", gap: space["--space-10"], minWidth: 0, minHeight: 44 },
  words: { display: "flex", flexDirection: "column", minWidth: 0 },
  value: { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", fontSize: type["--font-size-xs"], color: color["--text-4"] },
  column: { boxSizing: "border-box", display: "flex", flexDirection: "column", alignItems: "stretch", gap: space["--space-4"], maxWidth: "100%" },
});
