import * as stylex from "@stylexjs/stylex";
import type { ReactNode } from "react";
import { color, radius, space, type } from "./tokens.stylex";

export function Kbd({ xstyle, children }: { xstyle?: stylex.StyleXStyles; children: ReactNode }) {
  return <kbd data-ui="kbd" {...stylex.props(s.cap, xstyle)}>{children}</kbd>;
}

const s = stylex.create({
  cap: {
    padding: `0 ${space["--space-4"]}`,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: color["--border-3"],
    borderRadius: radius["--radius-mark"],
    fontFamily: type["--font"],
    fontSize: 11,
    fontWeight: type["--weight-medium"],
    lineHeight: "normal",
    color: color["--text-3"],
  },
});
