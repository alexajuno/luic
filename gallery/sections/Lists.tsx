import * as stylex from "@stylexjs/stylex";
import { useState } from "react";
import {
  AgentMark, dayText, DueChip, FieldChip, FilterChip, GLYPH, GroupHead, type Hue, Kbd, LabelChip, LabelDot, LiveDot, LiveDots, Mention, Notice, NoticeLines, NoticeMark, Pill, PrioIcon,
  PropButton, PropText, Row, RowDate, RowIcon, RowTitle, RunRow, Spacer, StateIcon, StatusItem, StatusName, StatusText, StatusWord, Swatch, Tally, TreeList, TreeRow, WorkDot, WorkRing,
} from "../../src";
import { color, space } from "../../src/tokens.stylex";
import { Column, Line, Section } from "../frame";

const HUES: Hue[] = [0, 1, 2, 3, 4, 5, 6, 7];
const LOOKS: [string, { focus?: boolean; selected?: boolean; context?: boolean; nested?: boolean; sub?: boolean }][] = [
  ["A row", {}], ["In focus", { focus: true }], ["Selected", { selected: true }], ["There for context", { context: true }], ["Nested", { nested: true }], ["A sub-row", { sub: true }],
];
const inDays = (days: number) => dayText(new Date(Date.now() + days * 86_400_000));

export function Lists() {
  const [folded, setFolded] = useState(false);
  return (
    <>
      <Section title="Chips">
        <Line name="label">{HUES.map((h) => <LabelChip key={h} hue={h}>Label {h}</LabelChip>)}</Line>
        <Line name="dot">{HUES.map((h) => <LabelDot key={h} hue={h} />)}</Line>
        <Line name="pill"><Pill>12 rows</Pill><Pill>{GLYPH.clock}Yesterday</Pill></Line>
        <Line name="field">
          {(["plain", "filled", "quiet"] as const).map((look) => <FieldChip key={look} look={look} icon={<StateIcon state="running" />}>In Progress</FieldChip>)}
          <FieldChip unset icon={GLYPH.tag}>Labels</FieldChip>
          <FieldChip look="search" icon={GLYPH.label}>In a search box</FieldChip>
        </Line>
        <Line name="due">
          <DueChip due={inDays(30)} /><DueChip due={`${inDays(30)}T20:00`} at="row" /><DueChip due={inDays(3)} /><DueChip due={inDays(-1)} /><DueChip due={inDays(-1)} closed at="prop" />
        </Line>
        <Line name="filter">
          <FilterChip label={<>{GLYPH.tag}Label</>} op="is" opTitle="Change the operator" onOp={() => {}} values="design" valuesTitle="Change the values" onValues={() => {}} onRemove={() => {}} />
          <FilterChip search label="Status" op="is any of" opTitle="Change the operator" onOp={() => {}} icons={<StateIcon state="running" />} values="2 states" valuesTitle="Change the values" onValues={() => {}} onRemove={() => {}} />
          <FilterChip foreign label="Owner" op="is" opTitle="Change the operator" onOp={() => {}} values="unknown here" valuesTitle="Change the values" onValues={() => {}} onRemove={() => {}} />
        </Line>
        <Line name="other"><Mention>@someone</Mention><Kbd>Ctrl K</Kbd><AgentMark name="scout" title="Added by scout" /></Line>
      </Section>
      <Section title="Rows">
        <GroupHead folded={folded} toggle={() => setFolded(!folded)} toggleTip={`${folded ? "Expand" : "Collapse"} group  T`} icon={<StateIcon state="running" />} label="In Progress" count={LOOKS.length} add={() => {}} addLabel="New issue" />
        <TreeList folded={folded}>
          {LOOKS.map(([name, look]) => (
            <li key={name}>
              <Row href="#rows" inTree {...look}>
                <RowIcon dim={look.context}><PrioIcon level="high" /></RowIcon><RowIcon dim={look.context}><StateIcon state="running" /></RowIcon>
                <RowTitle>{name}</RowTitle><Spacer /><RowDate dim={look.context}>Dec 13</RowDate>
              </Row>
            </li>
          ))}
        </TreeList>
        <GroupHead folded toggle={() => {}} icon={<StateIcon state="backlog" />} label="Backlog" count={12} />
        <GroupHead folded toggle={() => {}} label="21 to 27 Dec" count={8} end="320k" />
        <Line name="card">
          <Row href="#rows" card><RowTitle>A card</RowTitle><RowDate>Dec 13</RowDate></Row>
          <Row href="#rows" card focus><RowTitle>In focus</RowTitle><RowDate>Dec 13</RowDate></Row>
          <Row href="#rows" card selected><RowTitle>Selected</RowTitle><RowDate>Dec 13</RowDate></Row>
        </Line>
      </Section>
      <Section title="Notices">
        <Column width={400}>
          <Notice href="#notices"><NoticeMark kind="status"><StateIcon state="waiting" size={32} /></NoticeMark><NoticeLines title="Unread, about an issue" says="It waits on you" age="4m" /></Notice>
          <Notice href="#notices" focus><NoticeMark kind="agent">S</NoticeMark><NoticeLines read title="Read, in focus, from an agent" from="with lead" says="wrote to you" age="2h" /></Notice>
          <Notice href="#notices" selected><NoticeMark>{GLYPH.chat}</NoticeMark><NoticeLines read title="Selected, a chat" says="replied" age="1d" /></Notice>
        </Column>
      </Section>
      <Section title="Details, trees and runs">
        <Column width={272}>
          <PropButton title="Status"><StateIcon state="running" />In Progress</PropButton>
          <PropButton tall title="Labels"><LabelChip hue={1}>design</LabelChip><LabelChip hue={4}>web</LabelChip></PropButton>
          <PropText>A detail with nothing to pick</PropText>
          <PropText wrap>A long one wraps: packages/web/src/parts/and-on-and-on-and-on/until-the-end</PropText>
        </Column>
        <Column width={228}>
          <Tally mark={<Swatch fill={s.one} />} name="Design" value={12} of={20} onClick={() => {}} open />
          <Tally under dim name="Tokens" value={7} />
          <Tally mark={<Swatch fill={s.two} />} name="Web" value={14} of={10} over onClick={() => {}} open={false} />
          <Tally name="Picked" value={3} on onClick={() => {}} />
        </Column>
        <Column width={236}>
          <TreeRow>{GLYPH.folder}src</TreeRow>
          <TreeRow on>{GLYPH.file}App.tsx</TreeRow>
          <TreeRow nested>{GLYPH.file}main.tsx</TreeRow>
        </Column>
        <Column>
          <RunRow><span>explore</span><span>Reading the styles</span></RunRow>
          <RunRow title="Open it" onClick={() => {}}><span>reviewer</span><span>Reading the diff</span></RunRow>
        </Column>
      </Section>
      <Section title="Live marks">
        <Line name="dot">{(["idle", "working", "asks", "replied", "closed", "off"] as const).map((st) => <LiveDot key={st} state={st} title={st} />)}</Line>
        <Line name="dots"><LiveDots dots={[{ key: "a", state: "asks" }, { key: "b", state: "replied" }, { key: "c", state: "working" }]} /></Line>
        <Line name="work"><WorkDot working /><WorkDot working={false} /><span {...stylex.props(s.ringed)}><WorkRing /></span></Line>
        <Line name="status">
          <StatusItem><StatusName>Memory</StatusName><StatusText>5.2 GB</StatusText></StatusItem>
          <StatusItem onClick={() => {}} title="Open"><StatusName>Quota</StatusName><StatusText><StatusWord>Week</StatusWord>54%</StatusText></StatusItem>
          <StatusItem><StatusName>Disk</StatusName><StatusText tone="warning">91%</StatusText><StatusText tone="danger">full soon</StatusText></StatusItem>
        </Line>
      </Section>
    </>
  );
}

const s = stylex.create({
  one: { backgroundColor: color["--label-1"] },
  two: { backgroundColor: color["--label-4"] },
  ringed: { position: "relative", width: 20, height: 20, marginInline: space["--space-4"], borderRadius: "50%", backgroundColor: color["--bg-active"] },
});
