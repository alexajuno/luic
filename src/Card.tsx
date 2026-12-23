import * as stylex from "@stylexjs/stylex";
import type { HTMLAttributes, ReactNode, Ref } from "react";
import { color, radius, shadow, space, type } from "./tokens.stylex";

export type CardProps = Omit<HTMLAttributes<HTMLElement>, "className" | "style" | "title"> & {
  title?: ReactNode;
  flush?: boolean;
  xstyle?: stylex.StyleXStyles;
  ref?: Ref<HTMLElement>;
};

export function Card({ title, flush, xstyle, children, ...rest }: CardProps) {
  return (
    <section data-ui="card" {...rest} {...stylex.props(s.card, flush && s.flush, xstyle)}>
      {title && <h2 {...stylex.props(s.title, flush && s.inset)}>{title}</h2>}
      {children}
    </section>
  );
}

const s = stylex.create({
  card: {
    boxSizing: "border-box",
    minWidth: 0,
    padding: space["--space-16"],
    borderRadius: radius["--radius-card"],
    backgroundColor: color["--bg-card"],
    boxShadow: shadow["--shadow-card"],
  },
  flush: { padding: 0, overflow: "hidden" },
  title: {
    marginTop: 0,
    marginInline: 0,
    marginBottom: space["--space-12"],
    fontSize: type["--font-size-sm"],
    fontWeight: type["--weight-medium"],
    lineHeight: "16px",
    color: color["--text-3"],
  },
  inset: { paddingTop: space["--space-16"], paddingInline: space["--space-16"] },
});
