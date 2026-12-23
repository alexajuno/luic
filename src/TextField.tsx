import * as stylex from "@stylexjs/stylex";
import type { InputHTMLAttributes, Ref } from "react";
import { floor } from "./floor";
import { color } from "./tokens.stylex";

export type TextFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "className" | "style"> & { password?: boolean; terminal?: boolean; xstyle?: stylex.StyleXStyles; ref?: Ref<HTMLInputElement> };

export function TextField({ password, terminal, xstyle, ref, ...rest }: TextFieldProps) {
  return <input ref={ref} type={password ? "password" : "text"} autoComplete={password ? "one-time-code" : undefined} {...rest} {...stylex.props(floor.field, terminal && s.terminal, xstyle)} />;
}

const s = stylex.create({
  terminal: {
    height: 24,
    paddingInline: 0,
    borderWidth: 0,
    borderRadius: 0,
    backgroundColor: "transparent",
    fontFamily: "inherit",
    fontSize: "inherit",
    fontWeight: "inherit",
    caretColor: { default: null, ":read-only": "transparent" },
    caretShape: "block",
    "::placeholder": { color: { default: color["--text-4"], ":focus:not(:read-only)": "transparent" } },
  },
});
