import * as stylex from "@stylexjs/stylex";
import type { InputHTMLAttributes, ReactNode } from "react";
import { floor } from "./floor";
import { color, radius, size, space } from "./tokens.stylex";

export type FilterFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "className" | "style"> & {
  icon?: ReactNode;
  xstyle?: stylex.StyleXStyles;
};

export function FilterField({ icon, xstyle, ...rest }: FilterFieldProps) {
  return (
    <label {...stylex.props(s.field, xstyle)}>
      {icon}
      <input type="text" {...rest} {...stylex.props(floor.field, s.input)} />
    </label>
  );
}

const s = stylex.create({
  field: {
    flex: "none",
    display: "flex",
    alignItems: "center",
    gap: space["--space-6"],
    height: size["--control-md"],
    paddingBlock: 0,
    paddingInline: space["--space-8"],
    borderRadius: radius["--radius-control"],
    boxShadow: `0 0 0 0.5px ${color["--border-2"]}`,
    color: color["--text-4"],
  },
  input: {
    flex: 1,
    minWidth: 0,
    boxSizing: "border-box",
    width: "100%",
    height: 26,
    padding: 0,
    borderWidth: 0,
    borderRadius: radius["--radius-field"],
    backgroundColor: "transparent",
    fontFamily: "inherit",
    fontSize: "inherit",
    fontWeight: "inherit",
    lineHeight: "inherit",
    color: color["--text-1"],
    outlineStyle: "none",
    "::placeholder": { color: color["--text-3"] },
  },
});
