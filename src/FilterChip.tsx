import * as stylex from "@stylexjs/stylex";
import { cloneElement, type HTMLAttributes, type MouseEvent, type ReactElement, type ReactNode } from "react";
import { GLYPH } from "./icons";
import { color, motion, radius, space, type } from "./tokens.stylex";

export type FilterChipProps = Omit<HTMLAttributes<HTMLSpanElement>, "className" | "style"> & {
  label: ReactNode;
  op: ReactNode;
  opTitle: string;
  onOp: () => void;
  icons?: ReactNode;
  values: ReactNode;
  valuesTitle: string;
  onValues: (e: MouseEvent<HTMLButtonElement>) => void;
  onRemove: () => void;
  search?: boolean;
  foreign?: boolean;
  iconGap?: boolean;
  removeIcon?: ReactElement<{ width?: number; height?: number }>;
};

export function FilterChip({ label, op, opTitle, onOp, icons, iconGap = true, removeIcon = cloneElement(GLYPH.close, { width: 12, height: 12 }), values, valuesTitle, onValues, onRemove, search, foreign, ...rest }: FilterChipProps) {
  const cut = [s.cut, search && s.searchCut, foreign && s.foreignCut];
  const button = [s.part, s.button, cut, search && s.searchButton];
  const quiet = [button, s.quiet, search && s.searchQuiet, foreign && s.foreignButton];
  return (
    <span {...rest} {...stylex.props(s.chip, search && s.searchChip, foreign && s.foreignChip)}>
      <span {...stylex.props(s.part, search && s.searchPart, foreign && s.foreignText)}>{label}</span>
      <button type="button" data-ui="filter-chip" title={opTitle} onClick={onOp} {...stylex.props(quiet)}>{op}</button>
      <button type="button" data-ui="filter-chip" title={valuesTitle} onClick={onValues}
        {...stylex.props(button, s.values, foreign && s.foreignButton)}>{icons}<span {...stylex.props(s.text, icons && iconGap ? s.afterIcon : null)}>{values}</span></button>
      <button type="button" data-ui="filter-chip" title="Remove filter" onClick={onRemove} {...stylex.props(quiet)}>{removeIcon}</button>
    </span>
  );
}

const s = stylex.create({
  chip: {
    boxSizing: "border-box",
    display: "inline-flex",
    alignItems: "stretch",
    height: 24,
    borderWidth: "0.5px",
    borderStyle: "solid",
    borderColor: color["--ring-btn"],
    borderRadius: radius["--radius-field"],
    overflow: "hidden",
    backgroundColor: color["--btn"],
  },
  part: {
    display: "inline-flex",
    alignItems: "center",
    gap: space["--space-4"],
    height: "auto",
    paddingBlock: 0,
    paddingInline: space["--space-6"],
    borderWidth: 0,
    borderRadius: 0,
    backgroundColor: "transparent",
    color: color["--text-2"],
    fontFamily: type["--font"],
    fontSize: type["--font-size-xs"],
    fontWeight: type["--weight-regular"],
    lineHeight: "normal",
    whiteSpace: "nowrap",
  },
  button: {
    cursor: "pointer",
    backgroundColor: { default: "transparent", ":hover": color["--btn-hover"] },
    color: { default: color["--text-2"], ":hover": color["--text-1"] },
    transitionProperty: "background-color, color",
    transitionDuration: motion["--duration-quick"],
  },
  cut: { borderLeftWidth: "0.5px", borderLeftStyle: "solid", borderLeftColor: color["--ring-btn"] },
  quiet: { color: { default: color["--text-3"], ":hover": color["--text-1"] } },
  values: { maxWidth: 240 },
  text: { overflow: "hidden", textOverflow: "ellipsis" },
  afterIcon: { marginLeft: space["--space-2"] },
  searchChip: {
    flex: "none",
    borderColor: color["--border-tip"],
    backgroundColor: "transparent",
    backgroundImage: "none",
    cursor: "default",
  },
  searchPart: { color: color["--text-tip"] },
  searchButton: {
    backgroundColor: { default: "transparent", ":hover": color["--bg-cmd-on"] },
    color: { default: color["--text-tip"], ":hover": color["--text-cmd-on"] },
  },
  searchCut: { borderLeftColor: color["--border-tip"] },
  searchQuiet: { color: { default: color["--text-tip-key"], ":hover": color["--text-cmd-on"] } },
  foreignChip: { borderColor: color["--danger"] },
  foreignCut: { borderColor: color["--danger"], borderLeftColor: color["--danger"] },
  foreignText: { color: color["--danger"] },
  foreignButton: { color: { default: color["--danger"], ":hover": color["--text-cmd-on"] } },
});
