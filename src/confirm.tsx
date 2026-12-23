import * as stylex from "@stylexjs/stylex";
import { Button } from "./Button";
import { closeMenu, openMenu } from "./menu";
import { color, space, type } from "./tokens.stylex";

export type Asked = { anchor: Element | null; text: string; label: string; run: () => unknown; width?: number; hook?: string };

export function confirm({ anchor, text, label, run, width = 284, hook }: Asked) {
  openMenu({ anchor, end: true, width, hook, items: () => [], render: () => <Confirm text={text} label={label} run={run} /> });
}

function Confirm({ text, label, run }: Pick<Asked, "text" | "label" | "run">) {
  return (
    <div {...stylex.props(s.box)}>
      <p {...stylex.props(s.text)}>{text}</p>
      <div {...stylex.props(s.foot)}>
        <Button type="button" size="sm" onClick={closeMenu}>Cancel</Button>
        <Button type="button" size="sm" variant="primary" onClick={() => { closeMenu(); void run(); }}>{label}</Button>
      </div>
    </div>
  );
}

const s = stylex.create({
  box: { display: "flex", flexDirection: "column", gap: space["--space-12"], width: 260, padding: space["--space-12"] },
  text: { margin: 0, fontFamily: type["--font"], fontSize: type["--font-size-sm"], fontWeight: type["--weight-regular"], lineHeight: "19px", color: color["--text-tip"] },
  foot: { display: "flex", justifyContent: "flex-end", gap: space["--space-8"] },
});
