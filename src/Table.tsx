import * as stylex from "@stylexjs/stylex";
import type { HTMLAttributes, ReactNode, TdHTMLAttributes, ThHTMLAttributes } from "react";
import { media } from "./media.stylex";
import { color, motion, space, type } from "./tokens.stylex";

type Look = { xstyle?: stylex.StyleXStyles };
type Plain<T> = Omit<T, "className" | "style">;

export function Table({ head, label, xstyle, children }: Look & { head?: ReactNode; label?: string; children: ReactNode }) {
  return (
    <table data-ui="table" aria-label={label} {...stylex.props(s.table, xstyle)}>
      {head && <thead><tr>{head}</tr></thead>}
      <tbody>{children}</tbody>
    </table>
  );
}

export function TableHead({ width, xstyle, ...rest }: Plain<ThHTMLAttributes<HTMLTableCellElement>> & Look & { width?: number }) {
  return <th scope="col" {...rest} {...stylex.props(s.cell, s.head, width !== undefined && dyn.width(width), xstyle)} />;
}

export function TableRow({ on, onClick, xstyle, ...rest }: Plain<HTMLAttributes<HTMLTableRowElement>> & Look & { on?: boolean }) {
  return <tr data-ui="table-row" onClick={onClick} {...rest} {...stylex.props(s.row, onClick && s.press, on && s.on, xstyle)} />;
}

export function TableCell({ dim, xstyle, ...rest }: Plain<TdHTMLAttributes<HTMLTableCellElement>> & Look & { dim?: boolean }) {
  return <td {...rest} {...stylex.props(s.cell, dim && s.dim, xstyle)} />;
}

const s = stylex.create({
  table: { width: "100%", borderCollapse: "collapse", fontFamily: type["--font"], fontSize: type["--font-size-sm"], fontVariantNumeric: "tabular-nums", color: color["--text-1"] },
  cell: {
    height: 38,
    paddingBlock: 0,
    paddingInline: { default: space["--space-16"], [media.phone]: space["--space-8"] },
    borderTopWidth: { default: 1, ":is(thead *)": 0 },
    borderTopStyle: "solid",
    borderTopColor: color["--hairline"],
    borderLeftWidth: { default: 1, ":first-child": 0 },
    borderLeftStyle: "solid",
    borderLeftColor: color["--hairline"],
    fontWeight: type["--weight-regular"],
    textAlign: "left",
    whiteSpace: "nowrap",
  },
  head: { height: 36, color: color["--text-3"] },
  dim: { color: color["--text-3"] },
  row: { backgroundColor: { default: null, ":hover": color["--row-hover"] }, transitionProperty: "background-color", transitionDuration: motion["--duration-quick"] },
  press: { cursor: "pointer" },
  on: { backgroundColor: { default: color["--bg-hover"], ":hover": color["--bg-hover"] } },
});

const dyn = stylex.create({ width: (v: number) => ({ width: v }) });
