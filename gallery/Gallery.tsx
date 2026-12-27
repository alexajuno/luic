import * as stylex from "@stylexjs/stylex";
import { type ReactNode, useEffect, useState } from "react";
import { Bar, BarTitle, GLYPH, installTooltips, MenuHost, Scroll, Segment, ToastHost, ViewerHost } from "../src";
import { media } from "../src/media.stylex";
import { type Mode, pinned, pinTheme } from "../src/theme";
import { color, space } from "../src/tokens.stylex";
import { Buttons } from "./sections/Buttons";
import { Calendar } from "./sections/Calendar";
import { Chat } from "./sections/Chat";
import { Data } from "./sections/Data";
import { Fields } from "./sections/Fields";
import { Lists } from "./sections/Lists";
import { Menus } from "./sections/Menus";
import { Pages } from "./sections/Pages";
import { DrawnIcons, Icons, LinearIcons, Tokens } from "./sections/Tokens";

const MODES: { mode: Mode | null; name: string; icon: ReactNode }[] = [
  { mode: null, name: "System", icon: GLYPH.system }, { mode: "light", name: "Light", icon: GLYPH.light }, { mode: "dark", name: "Dark", icon: GLYPH.dark },
];

export function Gallery() {
  const [mode, setMode] = useState(pinned);
  const pick = (to: Mode | null) => { pinTheme(to); setMode(to); };
  useEffect(installTooltips, []);
  return (
    <div {...stylex.props(s.window)}>
      <Bar crumb={<BarTitle>luic</BarTitle>} tools={
        <span role="radiogroup" aria-label="Theme" {...stylex.props(s.picks)}>
          {MODES.map((m) => <Segment key={m.name} on={mode === m.mode} onClick={() => pick(m.mode)}>{m.icon}{m.name}</Segment>)}
        </span>
      } />
      <Scroll>
        <main {...stylex.props(s.page)} key={mode}>
          <Buttons />
          <Fields />
          <Lists />
          <Menus />
          <Data />
          <Calendar />
          <Chat />
          <Pages />
          <Icons />
          <LinearIcons />
          <DrawnIcons />
          <Tokens />
        </main>
      </Scroll>
      <MenuHost />
      <ToastHost />
      <ViewerHost />
    </div>
  );
}

const s = stylex.create({
  window: { display: "flex", flexDirection: "column", height: "100dvh", backgroundColor: color["--bg-panel"] },
  picks: { display: "flex", gap: space["--space-4"] },
  page: { boxSizing: "border-box", maxWidth: 1080, marginInline: "auto", paddingBlock: space["--space-24"], paddingInline: { default: space["--space-24"], [media.phone]: space["--space-16"] } },
});
