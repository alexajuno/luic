import * as stylex from "@stylexjs/stylex";
import type { MouseEvent, ReactNode } from "react";
import { floor } from "./floor";
import { color, radius, type } from "./tokens.stylex";

export function RunRow({ title, onClick, onMouseDown, children }: { title?: string; onClick?: () => void; onMouseDown?: (e: MouseEvent) => void; children: ReactNode }) {
  if (!onClick) return <div {...stylex.props(s.row)}>{children}</div>;
  return <button type="button" data-ui="run-row" title={title} onMouseDown={onMouseDown} onClick={onClick} {...stylex.props(floor.button, s.row, s.button)}>{children}</button>;
}

const s = stylex.create({
  row: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    height: 26,
    paddingBlock: 0,
    paddingInline: 8,
    fontSize: type["--font-size-xs"],
    color: color["--text-3"],
    whiteSpace: "nowrap",
  },
  button: {
    width: "100%",
    borderWidth: 0,
    borderRadius: radius["--radius-control"],
    backgroundColor: { default: "transparent", ":hover": color["--bg-pop-on"] },
    fontFamily: type["--font"],
    fontWeight: type["--weight-regular"],
    lineHeight: "normal",
    textAlign: "left",
    cursor: "pointer",
  },
});
