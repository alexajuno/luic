import * as stylex from "@stylexjs/stylex";
import { useState } from "react";
import { AppMark, AppSwitch, Bar, BarCrumb, BarLink, BarMore, BarSep, BarTitle, Button, Card, GLYPH, IconButton, LabelChip, NavCount, NavItem, NavLabel, NavTitle, Page, RAIL, Scroll, Side, SideEdge, SideRail } from "../../src";
import { color, space } from "../../src/tokens.stylex";
import { Section } from "../frame";

const drawn = (shape: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="slateblue">${shape}</svg>`)}`;
const ROUND = drawn('<circle cx="8" cy="8" r="8"/>'), SQUARE = drawn('<rect width="16" height="16" rx="4"/>');

export function Pages() {
  return (
    <>
      <Section title="Card">
        <div {...stylex.props(s.cards)}>
          <Card title="With a title">A card holds one thing the page is about.</Card>
          <Card>With no title.</Card>
          <Card title="Flush" flush><div {...stylex.props(s.fill)}>Its content reaches the edges.</div></Card>
        </div>
      </Section>
      <Section title="Page">
        <div {...stylex.props(s.stack)}>
          <Card flush>
            <Bar crumb={<BarTitle>Title</BarTitle>} tools={<><IconButton label="Search" icon={GLYPH.search} /><Button size="sm">Action</Button></>}><LabelChip hue={2}>Open</LabelChip></Bar>
          </Card>
          <Card flush>
            <Bar crumb={<><BarLink crumb href="#page">Issues</BarLink><BarSep /><BarCrumb>An issue's title</BarCrumb></>} tools={<BarMore title="Actions" />} />
            <div {...stylex.props(s.short)}><Scroll><Page>A page's content, which scrolls under its bar.</Page></Scroll></div>
          </Card>
        </div>
      </Section>
      <Section title="Sidebar">
        <div {...stylex.props(s.frame)}>
          <Side>
            <NavItem href="#sidebar" here icon={GLYPH.inbox}><NavTitle>Inbox</NavTitle></NavItem>
            <NavItem href="#sidebar" icon={GLYPH.issues}><NavTitle>Issues</NavTitle></NavItem>
            <NavLabel>Views</NavLabel>
            <NavItem href="#sidebar" icon={GLYPH.files}><NavTitle>A view whose name is too long for the sidebar</NavTitle></NavItem>
          </Side>
        </div>
        <Rail />
        <Rail open />
      </Section>
      <Section title="Apps">
        <div {...stylex.props(s.apps)}>
          <AppSwitch at="First" onPick={() => {}} apps={[{ name: "First", href: "#apps", mark: ROUND }, { name: "Second", href: "#apps", mark: SQUARE }]} />
          <AppSwitch at="First" onPick={() => {}} apps={[{ name: "First", href: "#apps", mark: ROUND }]} />
          <AppSwitch at="First" onPick={() => {}} more={[{ label: "Settings", icon: GLYPH.sliders, hint: "Ctrl ," }]} apps={[{ name: "First", href: "#apps", mark: ROUND }, { name: "Second", href: "#apps", mark: SQUARE }]} />
          <AppMark src={ROUND} size={32} />
          <AppMark src={SQUARE} size={32} />
        </div>
      </Section>
    </>
  );
}

function Rail({ open = false }: { open?: boolean }) {
  const [wide, setWide] = useState(open);
  return (
    <div {...stylex.props(s.frame, s.rail(wide ? RAIL.wide : RAIL.narrow))}>
      <span {...stylex.props(s.panel)} />
      <Side rail>
        <SideRail>
          <NavItem rail wide={wide} href="#sidebar" title="Inbox" name="Inbox" icon={GLYPH.inbox}><NavCount>3</NavCount></NavItem>
          <NavItem rail wide={wide} here href="#sidebar" title="Issues" name="Issues" icon={GLYPH.issues} />
          <NavItem rail wide={wide} href="#sidebar" title="Chats" name="Chats" icon={GLYPH.chat} />
        </SideRail>
        <SideEdge wide={wide} onWide={setWide} />
      </Side>
    </div>
  );
}

const s = stylex.create({
  cards: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: space["--space-12"], alignItems: "start" },
  stack: { display: "flex", flexDirection: "column", gap: space["--space-12"] },
  apps: { display: "flex", alignItems: "center", gap: space["--space-24"] },
  fill: { padding: space["--space-16"], backgroundColor: color["--bg-hover"] },
  short: { display: "flex", height: 80 },
  frame: { position: "relative", display: "inline-block", verticalAlign: "top", overflow: "hidden", width: 244, height: 180, marginRight: space["--space-24"], transform: "translateZ(0)", backgroundColor: color["--bg-app"] },
  rail: (width: number) => ({ width: 160, "--side-w": `${width}px` }),
  panel: { position: "absolute", top: 8, right: 0, bottom: 8, left: "var(--side-w)", borderWidth: "0.5px", borderStyle: "solid", borderColor: color["--border-2"], borderRadius: 12, backgroundColor: color["--bg-panel"] },
});
