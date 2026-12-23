import * as stylex from "@stylexjs/stylex";
import type { KeyboardEvent } from "react";
import { color, motion, radius, space, type } from "./tokens.stylex";

export type SwatchOption<K extends string> = { key: K; name: string; fill: stylex.StyleXStyles };

export function SwatchPick<K extends string>({ label, options, value, onPick, disabled }: { label: string; options: SwatchOption<K>[]; value: K; onPick: (key: K) => void; disabled?: boolean }) {
  const onKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    const by = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!by) return;
    e.preventDefault();
    const next = (options.findIndex((o) => o.key === value) + by + options.length) % options.length;
    onPick(options[next].key);
    e.currentTarget.querySelectorAll("button")[next].focus();
  };
  return (
    <span data-ui="swatch-pick" role="radiogroup" aria-label={label} onKeyDown={onKeyDown} {...stylex.props(s.row)}>
      {options.map((o) => {
        const on = o.key === value;
        return (
          <button key={o.key} type="button" role="radio" aria-checked={on} aria-label={o.name} title={on ? undefined : o.name} tabIndex={on ? 0 : -1} disabled={disabled} onClick={() => onPick(o.key)} {...stylex.props(s.pick, on && s.on)}>
            <span {...stylex.props(s.dot, o.fill)} />
            <span aria-hidden="true" {...stylex.props(s.fold, on && s.unfold)}><span {...stylex.props(s.name)}>{o.name}</span></span>
          </button>
        );
      })}
    </span>
  );
}

const s = stylex.create({
  row: { display: "inline-flex", alignItems: "center", minWidth: 0 },
  pick: {
    display: "inline-flex", alignItems: "center", height: 24, margin: 0, paddingBlock: 0, paddingInline: 7, borderWidth: 0, borderRadius: radius["--radius-pill"], backgroundColor: { default: "transparent", ":hover": color["--bg-hover"] },
    fontFamily: type["--font"], fontSize: type["--font-size-xs"], fontWeight: type["--weight-medium"], color: color["--text-1"], cursor: "pointer",
    outlineStyle: { default: "none", ":focus-visible": "solid" }, outlineWidth: 1, outlineColor: color["--accent"], transitionProperty: "background-color", transitionDuration: motion["--duration-state"],
  },
  on: { backgroundColor: { default: color["--bg-active"], ":hover": color["--bg-active"] } },
  dot: { flex: "none", width: 8, height: 8, borderRadius: radius["--radius-pill"] },
  fold: { display: "grid", gridTemplateColumns: "0fr", transitionProperty: "grid-template-columns", transitionDuration: motion["--duration-state"], transitionTimingFunction: motion["--ease-glide"] },
  unfold: { gridTemplateColumns: "1fr" },
  name: { minWidth: 0, overflow: "hidden", whiteSpace: "nowrap", textIndent: space["--space-6"] },
});
