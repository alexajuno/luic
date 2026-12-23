import * as stylex from "@stylexjs/stylex";
import type { InputHTMLAttributes, ReactNode, Ref } from "react";
import { floor } from "./floor";
import { GLYPH } from "./icons";
import { color, radius, space, type } from "./tokens.stylex";

export type PanelSearchProps = Omit<InputHTMLAttributes<HTMLInputElement>, "className" | "style" | "type"> & { ref?: Ref<HTMLInputElement>; icon?: ReactNode };

export function PanelSearch({ ref, icon = GLYPH.search, ...rest }: PanelSearchProps) {
  const input = <input ref={ref} type="text" {...rest} {...stylex.props(floor.field, s.input)} />;
  if (icon === null) return input;
  return (
    <span {...stylex.props(s.box)}>
      <span aria-hidden {...stylex.props(s.icon)}>{icon}</span>
      {input}
    </span>
  );
}

const s = stylex.create({
  box: { position: "relative", display: "block" },
  icon: { position: "absolute", top: 0, bottom: 0, left: space["--space-12"], display: "flex", alignItems: "center", color: color["--text-3"], pointerEvents: "none" },
  input: {
    display: "block",
    width: "100%",
    height: 44,
    boxSizing: "border-box",
    paddingBlock: space["--space-12"],
    paddingInline: 36,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: { default: color["--border-3"], ":focus": color["--accent"] },
    borderRadius: radius["--radius-card"],
    backgroundColor: "transparent",
    fontFamily: type["--font"],
    fontSize: type["--font-size-sm"],
    fontWeight: type["--weight-medium"],
    lineHeight: "normal",
    color: color["--text-1"],
    outlineStyle: { default: "none", ":focus": "solid" },
    outlineWidth: { default: null, ":focus": 1 },
    outlineColor: { default: null, ":focus": color["--accent"] },
    outlineOffset: { default: null, ":focus": -1 },
    "::placeholder": { color: color["--text-3"] },
  },
});
