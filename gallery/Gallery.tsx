import * as stylex from "@stylexjs/stylex";
import { type ReactNode, useLayoutEffect, useRef, useState } from "react";
import { BareButton, Bar, BarTitle, Button, Card, GLYPH, type Hue, IconButton, LabelChip, LabelDot, Pill, Scroll, Segment } from "../src";
import { media } from "../src/media.stylex";
import { type Mode, pinned, pinTheme } from "../src/theme";
import { color, motion, part, radius, shadow, size, space, type } from "../src/tokens.stylex";

const HUES: Hue[] = [0, 1, 2, 3, 4, 5, 6, 7];
const MODES: { mode: Mode | null; name: string; icon: ReactNode }[] = [
  { mode: null, name: "System", icon: GLYPH.system }, { mode: "light", name: "Light", icon: GLYPH.light }, { mode: "dark", name: "Dark", icon: GLYPH.dark },
];
const names = (group: object) => Object.keys(group).filter((k) => k.startsWith("--"));

export function Gallery() {
  const [mode, setMode] = useState(pinned);
  const pick = (to: Mode | null) => { pinTheme(to); setMode(to); };
  return (
    <div {...stylex.props(s.window)}>
      <Bar crumb={<BarTitle>luic</BarTitle>} tools={
        <span role="radiogroup" aria-label="Theme" {...stylex.props(s.picks)}>
          {MODES.map((m) => <Segment key={m.name} on={mode === m.mode} onClick={() => pick(m.mode)}>{m.icon}{m.name}</Segment>)}
        </span>
      } />
      <Scroll>
        <main {...stylex.props(s.page)} key={mode}>
          <Parts />
          <Tokens />
        </main>
      </Scroll>
    </div>
  );
}

function Parts() {
  const [span, setSpan] = useState("Week");
  return (
    <>
      <Section title="Button">
        {(["default", "primary", "ghost"] as const).map((v) => (
          <Line key={v} name={v}>
            {(["sm", "md", "lg"] as const).map((z) => <Button key={z} variant={v} size={z}>Size {z}</Button>)}
            <Button variant={v} icon={GLYPH.plus}>With icon</Button>
            <Button variant={v} disabled>Disabled</Button>
          </Line>
        ))}
        <Line name="bare"><BareButton>Only its text</BareButton></Line>
      </Section>
      <Section title="Icon button">
        <Line name="size">{(["xs", "sm", "md"] as const).map((z) => <IconButton key={z} size={z} label={`Size ${z}`} icon={GLYPH.sliders} />)}</Line>
        <Line name="state">
          <IconButton label="Round" round icon={GLYPH.search} />
          <IconButton label="On" on icon={GLYPH.sliders} />
          <IconButton label="Disabled" disabled icon={GLYPH.trash} />
        </Line>
      </Section>
      <Section title="Segment">
        <Line name="pick one">
          <span role="radiogroup" aria-label="Span" {...stylex.props(s.picks)}>
            {["Day", "Week", "Month"].map((n) => <Segment key={n} on={span === n} onClick={() => setSpan(n)}>{n}</Segment>)}
          </span>
        </Line>
      </Section>
      <Section title="Chips">
        <Line name="label">{HUES.map((h) => <LabelChip key={h} hue={h}>Label {h}</LabelChip>)}</Line>
        <Line name="dot">{HUES.map((h) => <LabelDot key={h} hue={h} />)}</Line>
        <Line name="pill"><Pill>12 rows</Pill><Pill>{GLYPH.clock}Yesterday</Pill></Line>
      </Section>
      <Section title="Card">
        <div {...stylex.props(s.cards)}>
          <Card title="With a title">A card holds one thing the page is about.</Card>
          <Card>With no title.</Card>
          <Card title="Flush" flush><div {...stylex.props(s.fill)}>Its content reaches the edges.</div></Card>
        </div>
      </Section>
      <Section title="Page bar">
        <Card flush>
          <Bar crumb={<BarTitle>Title</BarTitle>} tools={<><IconButton label="Search" icon={GLYPH.search} /><Button size="sm">Action</Button></>}>
            <LabelChip hue={2}>Open</LabelChip>
          </Bar>
        </Card>
      </Section>
      <Section title="Icons">
        <div {...stylex.props(s.grid)}>{Object.entries(GLYPH).map(([n, g]) => <Named key={n} name={n}>{g}</Named>)}</div>
      </Section>
    </>
  );
}

function Tokens() {
  return (
    <>
      <Section title="Colours">
        <div {...stylex.props(s.grid)}>{names(color).map((n) => <Token key={n} name={n}><span {...stylex.props(s.swatch, dyn.fill(`var(${n})`))} /></Token>)}</div>
      </Section>
      <Section title="Shadows">
        <div {...stylex.props(s.grid)}>{names(shadow).map((n) => <Token key={n} name={n}><span {...stylex.props(s.swatch, dyn.shadow(`var(${n})`))} /></Token>)}</div>
      </Section>
      <Section title="Type">
        {names(type).map((n) => (
          <Token key={n} name={n}>
            <span {...stylex.props(s.sample, n.startsWith("--font-size") ? dyn.size(`var(${n})`) : n.startsWith("--weight") ? dyn.weight(`var(${n})`) : dyn.family(`var(${n})`))}>The quick brown fox</span>
          </Token>
        ))}
      </Section>
      <Section title="Corners">
        <div {...stylex.props(s.grid)}>{names(radius).map((n) => <Token key={n} name={n}><span {...stylex.props(s.swatch, s.box, dyn.radius(`var(${n})`))} /></Token>)}</div>
      </Section>
      <Section title="Sizes and space">
        {[...names(size), ...names(space)].map((n) => <Token key={n} name={n}><span {...stylex.props(s.rule, dyn.width(`var(${n})`))} /></Token>)}
      </Section>
      <Section title="Motion and parts">
        <div {...stylex.props(s.grid)}>{[...names(motion), ...names(part)].map((n) => <Token key={n} name={n} />)}</div>
      </Section>
    </>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return <section {...stylex.props(s.section)}><h2 {...stylex.props(s.head)}>{title}</h2>{children}</section>;
}

function Line({ name, children }: { name: string; children: ReactNode }) {
  return <div {...stylex.props(s.line)}><span {...stylex.props(s.name, s.lead)}>{name}</span>{children}</div>;
}

function Named({ name, children }: { name: string; children: ReactNode }) {
  return <span {...stylex.props(s.token)}>{children}<span {...stylex.props(s.name)}>{name}</span></span>;
}

function Token({ name, children }: { name: string; children?: ReactNode }) {
  const at = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState("");
  useLayoutEffect(() => { setValue(getComputedStyle(at.current!).getPropertyValue(name).trim()); }, [name]);
  return (
    <span ref={at} {...stylex.props(s.token)}>
      {children}
      <span {...stylex.props(s.words)}><span {...stylex.props(s.name)}>{name}</span><span title={value} {...stylex.props(s.value)}>{value}</span></span>
    </span>
  );
}

const dyn = stylex.create({
  fill: (v: string) => ({ backgroundColor: v }),
  shadow: (v: string) => ({ boxShadow: v }),
  radius: (v: string) => ({ borderRadius: v }),
  width: (v: string) => ({ width: v }),
  size: (v: string) => ({ fontSize: v }),
  weight: (v: string) => ({ fontWeight: v }),
  family: (v: string) => ({ fontFamily: v }),
});

const s = stylex.create({
  window: { display: "flex", flexDirection: "column", height: "100dvh", backgroundColor: color["--bg-panel"] },
  picks: { display: "flex", gap: space["--space-4"] },
  page: { boxSizing: "border-box", maxWidth: 1080, marginInline: "auto", paddingBlock: space["--space-24"], paddingInline: { default: space["--space-24"], [media.phone]: space["--space-16"] } },
  section: { marginBottom: 40 },
  head: { marginTop: 0, marginInline: 0, marginBottom: space["--space-12"], fontSize: type["--font-size-lg"], fontWeight: type["--weight-semibold"], color: color["--text-1"] },
  line: { display: "flex", flexWrap: "wrap", alignItems: "center", gap: space["--space-8"], minHeight: 40 },
  lead: { width: { default: 80, [media.phone]: "100%" }, marginTop: { default: 0, [media.phone]: space["--space-8"] } },
  name: { fontSize: type["--font-size-xs"], color: color["--text-3"], whiteSpace: "nowrap" },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", columnGap: space["--space-16"] },
  cards: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: space["--space-12"], alignItems: "start" },
  fill: { padding: space["--space-16"], backgroundColor: color["--bg-hover"] },
  token: { display: "flex", alignItems: "center", gap: space["--space-10"], minWidth: 0, minHeight: 44 },
  words: { display: "flex", flexDirection: "column", minWidth: 0 },
  value: { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", fontSize: type["--font-size-xs"], color: color["--text-4"] },
  swatch: { flex: "none", width: 28, height: 28, borderWidth: 1, borderStyle: "solid", borderColor: color["--border-2"], borderRadius: radius["--radius-control"] },
  box: { backgroundColor: color["--bg-active"] },
  rule: { flex: "none", height: 8, borderRadius: radius["--radius-mark"], backgroundColor: color["--accent"] },
  sample: { width: { default: 260, [media.phone]: 180 }, flex: "none", overflow: "hidden", whiteSpace: "nowrap", color: color["--text-1"] },
});
