import * as stylex from "@stylexjs/stylex";
import { media } from "./media.stylex";
import { color, motion } from "./tokens.stylex";

export type Live = "idle" | "working" | "asks" | "replied" | "closed" | "off" | "";

const breathe = stylex.keyframes({ "50%": { opacity: 0.4 } });

export function LiveDot({ state, still, title, xstyle }: { state: Live; still?: boolean; title?: string; xstyle?: stylex.StyleXStyles }) {
  return <span data-ui="live-dot" title={title} {...stylex.props(s.dot, tones[state || "none"], state === "working" && !still && s.breathe, xstyle)} />;
}

export function LiveDots({ dots }: { dots: { key: string; state: Live }[] }) {
  return <span data-ui="live-dots" {...stylex.props(s.dots)}>{dots.map((d) => <LiveDot key={d.key} state={d.state} still xstyle={s.small} />)}</span>;
}

const s = stylex.create({
  dot: {
    flex: "none",
    width: 8,
    height: 8,
    borderRadius: "50%",
    backgroundColor: color["--text-4"],
    transitionProperty: "background-color",
    transitionDuration: motion["--duration-move"],
  },
  breathe: {
    animationName: { default: breathe, [media.still]: "none" },
    animationDuration: { default: "2s", [media.still]: "0s" },
    animationTimingFunction: { default: "ease-in-out", [media.still]: "ease" },
    animationIterationCount: { default: "infinite", [media.still]: 1 },
  },
  small: { width: 6, height: 6 },
  dots: { display: "flex", alignItems: "center", gap: 3 },
});

const tones = stylex.create({
  none: {},
  off: {},
  idle: { backgroundColor: color["--state-review"] },
  working: { backgroundColor: color["--state-running"] },
  asks: { backgroundColor: color["--state-waiting"] },
  replied: { backgroundColor: color["--live-replied"] },
  closed: { backgroundColor: "transparent", boxShadow: `inset 0 0 0 1.5px ${color["--text-4"]}` },
});
