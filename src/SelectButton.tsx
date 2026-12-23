import * as stylex from "@stylexjs/stylex";
import { cloneElement, type ButtonHTMLAttributes, type ReactElement, type Ref } from "react";
import { color, motion, radius, shadow, space, type } from "./tokens.stylex";

const CARET_DOWN = <svg width="9" height="5" viewBox="0 0 9 5" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M1.25 0.9l3.25 3.2 3.25-3.2" /></svg>;

export type SelectButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "style"> & { ref?: Ref<HTMLButtonElement>; chevron?: ReactElement<{ className?: string }> };

export function SelectButton({ children, chevron = CARET_DOWN, type: kind = "button", ...rest }: SelectButtonProps) {
  return (
    <button data-ui="select-button" type={kind} {...rest} {...stylex.props(s.select)}>
      {children}
      {cloneElement(chevron, stylex.props(s.chev))}
    </button>
  );
}

const s = stylex.create({
  select: {
    position: "relative",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "flex-start",
    gap: space["--space-6"],
    minWidth: 116,
    height: 24,
    paddingBlock: 1,
    paddingLeft: space["--space-8"],
    paddingRight: 18,
    borderWidth: "0.5px",
    borderStyle: "solid",
    borderColor: "transparent",
    borderRadius: radius["--radius-field"],
    backgroundColor: { default: color["--bg-dp-select"], ":hover": color["--bg-dp-select-hover"] },
    boxShadow: {
      default: `0 0 0 0.5px ${color["--ring-dp"]}, ${shadow["--shadow-panel"]}`,
      ":hover": `0 0 0 0.5px ${color["--ring-dp-strong"]}, ${shadow["--shadow-panel"]}`,
    },
    color: { default: color["--text-tip"], ":hover": color["--text-dp-on"] },
    fontFamily: type["--font"],
    fontSize: type["--font-size-xs"],
    fontWeight: 400,
    lineHeight: "normal",
    whiteSpace: "nowrap",
    cursor: "pointer",
    transitionProperty: "background-color, color",
    transitionDuration: motion["--duration-state"],
  },
  chev: { position: "absolute", right: 6, top: 9.5 },
});
