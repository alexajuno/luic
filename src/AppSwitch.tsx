import * as stylex from "@stylexjs/stylex";
import { cloneElement, useState } from "react";
import type { SwitchApp } from "./apps";
import { floor } from "./floor";
import { GLYPH } from "./icons";
import { media } from "./media.stylex";
import { type MenuItem, openMenu, toggled } from "./menu";
import { color, motion, radius } from "./tokens.stylex";

export type AppSwitchProps = { apps: SwitchApp[]; at: string; title?: string; size?: number; onPick: (app: SwitchApp) => void; more?: MenuItem[]; xstyle?: stylex.StyleXStyles };

export function AppSwitch({ apps, at, title = "Switch app", size = 24, onPick, more = [], xstyle }: AppSwitchProps) {
  const [open, setOpen] = useState(false), here = apps.find((app) => app.name === at);
  if (apps.length < 2 && !more.length) return <span {...stylex.props(s.button, dyn.around(size), s.alone, xstyle)}>{here && <AppMark src={here.mark} size={size} />}</span>;
  const show = (anchor: Element) => {
    setOpen(true);
    openMenu({
      anchor, width: 208, onClose: () => setOpen(false),
      items: () => [
        ...apps.map((app, i) => ({ group: 0, label: app.name, icon: <AppMark src={app.mark} />, current: app === here, num: i + 1, hint: i + 1, run: () => { if (app !== here) onPick(app); } })),
        ...more.map((item) => ({ group: 1, ...item })),
      ],
    });
  };
  return (
    <button type="button" data-ui="app-switch" data-tip-side="right" aria-label={`${at}, switch app`} aria-haspopup="menu" aria-expanded={open} title={title}
      onClick={(e) => { if (!e.detail || !toggled(e.currentTarget)) show(e.currentTarget); }} {...stylex.props(floor.button, s.button, dyn.around(size), open && s.open, stylex.defaultMarker(), xstyle)}>
      {here && <AppMark src={here.mark} size={size} />}
      {cloneElement(GLYPH.down, stylex.props(s.arrow, open && s.shown))}
    </button>
  );
}

export function AppMark({ src, size = 18 }: { src: string; size?: number }) {
  return <img src={src} alt="" width={size} height={size} draggable={false} {...stylex.props(s.mark)} />;
}

const s = stylex.create({
  button: {
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-start",
    flex: "none",
    gap: 0,
    padding: 4,
    paddingRight: 0,
    borderWidth: 0,
    borderRadius: radius["--radius-field"],
    color: color["--text-3"],
    backgroundColor: { default: "transparent", ":hover": color["--bg-side-hover"] },
    transitionProperty: "background-color",
    transitionDuration: motion["--duration-quick"],
  },
  alone: { backgroundColor: "transparent" },
  open: { backgroundColor: { default: color["--bg-active"], ":hover": color["--bg-active"] } },
  arrow: { flex: "none", width: 10, height: 10, visibility: { default: "hidden", [stylex.when.ancestor(":hover")]: "visible", [media.touch]: "visible" } },
  shown: { visibility: "visible" },
  mark: {
    display: "block",
    flex: "none",
    transitionProperty: { default: "width, height", [media.still]: "none" },
    transitionDuration: motion["--duration-resize"],
    transitionTimingFunction: motion["--ease-resize"],
  },
});

const dyn = stylex.create({
  around: (size: number) => ({ width: size + 14, height: size + 8 }),
});
