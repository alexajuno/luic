import * as stylex from "@stylexjs/stylex";
import type { ReactNode } from "react";
import { BarButton } from "./BarButton";
import { Segment } from "./Segment";
import { Switch } from "./Switch";
import { color, shadow, space, type } from "./tokens.stylex";

export function OptionsBox({ label = "Display options", onReset, children }: { label?: string; onReset?: () => void; children: ReactNode }) {
  return (
    <div data-ui="options" role="dialog" aria-label={label} {...stylex.props(s.box)}>
      {children}
      {onReset && <footer {...stylex.props(s.foot)}><BarButton tone="strong" onClick={onReset}>Reset</BarButton></footer>}
    </div>
  );
}

export type OptionPick<K extends string> = { key: K; name: string; icon?: ReactNode; title?: string };

export function OptionPicks<K extends string>({ label, options, value, onPick }: { label: string; options: OptionPick<K>[]; value: K; onPick: (key: K) => void }) {
  return (
    <div role="radiogroup" aria-label={label} {...stylex.props(s.picks)}>
      {options.map((o) => <Segment key={o.key} on={o.key === value} title={o.title} onClick={() => onPick(o.key)}>{o.icon}{o.name}</Segment>)}
    </div>
  );
}

export function OptionSwitch({ label, on, change }: { label: string; on: boolean; change: (on: boolean) => void }) {
  return <label {...stylex.props(s.row, s.press)}><span>{label}</span><Switch small on={on} change={change} /></label>;
}

export function OptionRule() {
  return <hr {...stylex.props(s.rule)} />;
}

export const optionsPop = stylex.create({
  box: { width: 300, paddingBottom: 0, borderRadius: 12, borderColor: color["--border-tip"], backgroundColor: color["--bg-tip"], boxShadow: shadow["--shadow-keys"] },
});

const s = stylex.create({
  box: { paddingTop: space["--space-8"], paddingInline: space["--space-16"], paddingBottom: space["--space-8"], fontFamily: type["--font"] },
  picks: { display: "flex", gap: space["--space-6"], marginBlock: space["--space-8"], marginInline: -6 },
  row: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: space["--space-4"], height: 32, fontSize: type["--font-size-xs"], fontWeight: type["--weight-medium"], color: color["--text-tip-key"] },
  press: { cursor: "pointer", userSelect: "none" },
  rule: { height: "0.5px", marginBlock: space["--space-8"], marginInline: -16, borderWidth: 0, borderStyle: "none", backgroundColor: color["--border-tip"] },
  foot: {
    display: "flex", justifyContent: "flex-end", marginTop: space["--space-8"], marginInline: -16, marginBottom: -8, paddingBlock: space["--space-8"], paddingInline: space["--space-12"], borderTopWidth: "0.5px", borderTopStyle: "solid", borderTopColor: color["--border-tip"],
  },
});
