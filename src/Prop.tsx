import * as stylex from "@stylexjs/stylex";
import type { ButtonHTMLAttributes, ReactNode, Ref } from "react";
import { sx } from "./sx";
import { color, motion, radius, space, type } from "./tokens.stylex";

export type PropButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "style" | "type"> & {
  hook?: string;
  tall?: boolean;
  ref?: Ref<HTMLButtonElement>;
};

export function PropButton({ hook, tall, ...rest }: PropButtonProps) {
  return <button type="button" data-ui="prop" {...rest} {...sx(hook, s.prop, s.button, tall && s.tall)} />;
}

export function PropText({ wrap, children }: { wrap?: boolean; children: ReactNode }) {
  return <div {...stylex.props(s.prop, wrap && s.tall, wrap && s.wrap)}>{children}</div>;
}

const s = stylex.create({
  prop: {
    display: "flex",
    alignItems: "center",
    gap: space["--space-8"],
    width: "calc(100% + 16px)",
    height: 32,
    paddingBlock: 0,
    paddingInline: space["--space-8"],
    marginBlock: 0,
    marginInline: -8,
    borderWidth: 0,
    borderRadius: radius["--radius-control"],
    backgroundColor: "transparent",
    fontFamily: type["--font"],
    fontSize: type["--font-size-sm"],
    fontWeight: type["--weight-regular"],
    lineHeight: "normal",
    color: color["--text-1"],
    cursor: "default",
  },
  button: {
    whiteSpace: "nowrap",
    backgroundColor: { default: "transparent", ":hover": color["--bg-raised"] },
    cursor: "pointer",
    transitionProperty: "background-color, color",
    transitionDuration: motion["--duration-quick"],
  },
  tall: { height: "auto", minHeight: 32 },
  wrap: { overflowWrap: "anywhere" },
});
