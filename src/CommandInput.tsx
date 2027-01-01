import * as stylex from "@stylexjs/stylex";
import { media } from "./media.stylex";
import type { InputHTMLAttributes, Ref } from "react";
import { floor } from "./floor";
import { color, size, space, type } from "./tokens.stylex";

export type CommandInputProps = Omit<InputHTMLAttributes<HTMLInputElement>, "className" | "style" | "type"> & {
  xstyle?: stylex.StyleXStyles;
  ref?: Ref<HTMLInputElement>;
};

export function CommandInput({ ref, xstyle, ...rest }: CommandInputProps) {
  return <input ref={ref} type="text" {...rest} {...stylex.props(floor.field, s.input, xstyle)} />;
}

const s = stylex.create({
  input: {
    height: size["--control-sm"],
    paddingTop: 0,
    paddingRight: 0,
    paddingBottom: 0,
    paddingLeft: space["--space-2"],
    borderWidth: 0,
    borderRadius: 0,
    backgroundColor: "transparent",
    fontFamily: type["--font"],
    fontSize: { default: type["--font-size-sm"], [media.phone]: type["--font-size-lg"] },
    fontWeight: 400,
    lineHeight: "normal",
    textOverflow: "ellipsis",
    color: color["--text-tip"],
    "::placeholder": { color: color["--text-cmd-hint"] },
  },
});
