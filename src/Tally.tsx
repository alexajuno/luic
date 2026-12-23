import * as stylex from "@stylexjs/stylex";
import type { ReactNode } from "react";
import { floor } from "./floor";
import { GLYPH } from "./icons";
import { color, motion, radius, space, type } from "./tokens.stylex";

export type TallyProps = { name: ReactNode; value: ReactNode; of?: ReactNode; mark?: ReactNode; over?: boolean; under?: boolean; dim?: boolean; on?: boolean; open?: boolean; title?: string; onClick?: () => void };

export function Tally({ name, value, of, mark, over, under, dim, on, open, title, onClick }: TallyProps) {
  const inside = (
    <>
      {mark}
      <span data-tip-cut="" {...stylex.props(s.name, dim && s.dim)}>{name}</span>
      {open !== undefined && <span {...stylex.props(s.turn, open && s.turned)}>{GLYPH.right}</span>}
      <span {...stylex.props(s.value, dim && s.dim, over && s.over)}>{value}{of !== undefined && <span {...stylex.props(s.of)}> / {of}</span>}</span>
    </>
  );
  if (!onClick) return <div data-ui="tally" title={title} {...stylex.props(s.row, under && s.under)}>{inside}</div>;
  return <button type="button" data-ui="tally" title={title} aria-expanded={open} aria-pressed={on} onClick={onClick} {...stylex.props(floor.button, s.row, s.press, on && s.on, under && s.under, stylex.defaultMarker())}>{inside}</button>;
}

const s = stylex.create({
  row: {
    boxSizing: "border-box", display: "flex", alignItems: "center", gap: space["--space-8"], width: "100%", minWidth: 0, height: 28, padding: `0 ${space["--space-8"]}`, borderWidth: 0, borderRadius: radius["--radius-control"],
    fontFamily: type["--font"], fontSize: type["--font-size-sm"], fontWeight: type["--weight-regular"], lineHeight: "normal", fontVariantNumeric: "tabular-nums", textAlign: "left", color: color["--text-2"], backgroundColor: "transparent",
  },
  press: { backgroundColor: { default: "transparent", ":hover": color["--bg-side-hover"] } },
  on: { backgroundColor: { default: color["--bg-active"], ":hover": color["--bg-active"] } },
  under: { height: 24, paddingLeft: 24 },
  name: { minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
  dim: { color: color["--text-3"] },
  turn: {
    flex: "none", display: "grid", marginLeft: -4, opacity: { default: 0, [stylex.when.ancestor(":hover")]: 1, "@media (hover: none)": 1 }, color: color["--text-4"], transitionProperty: "transform, opacity", transitionDuration: motion["--duration-state"], transitionTimingFunction: motion["--ease-glide"],
  },
  turned: { transform: "rotate(90deg)", opacity: 1 },
  value: { flex: "none", marginLeft: "auto", color: color["--text-1"], whiteSpace: "nowrap" },
  over: { color: color["--warning"] },
  of: { color: color["--text-4"] },
});
