import * as stylex from "@stylexjs/stylex";
import { useState } from "react";
import {
  Button, Checkbox, CommandInput, FileButton, FilterField, GLYPH, linkBar, LinkBarButton, LinkField, OffscreenInput, PanelSearch, SettingCard, SettingInput, SettingPick, SettingRow,
  Switch, SwitchLabel, TextField, Title,
} from "../../src";
import { color, radius, space } from "../../src/tokens.stylex";
import { Column, Line, place, Section } from "../frame";

export function Fields() {
  const [on, setOn] = useState(true), [title, setTitle] = useState("A title, editable where it is");
  return (
    <>
      <Section title="Fields">
        <Line name="text"><TextField placeholder="Empty" aria-label="Empty field" xstyle={s.field} /><TextField defaultValue="Filled" aria-label="Filled field" xstyle={s.field} /><TextField password defaultValue="made up" aria-label="Password" xstyle={s.field} /></Line>
        <Line name="terminal"><span {...stylex.props(s.terminal)}><TextField terminal placeholder="Password" aria-label="Terminal field" /></span></Line>
        <Line name="filter"><FilterField icon={GLYPH.search} placeholder="Filter files…" aria-label="Filter files" xstyle={s.field} /></Line>
        <Line name="search"><span {...stylex.props(s.search)}><PanelSearch placeholder="Search shortcuts" aria-label="Search shortcuts" /></span></Line>
        <Line name="command"><CommandInput placeholder="Type a command or search…" aria-label="Command" xstyle={s.field} /></Line>
        <Line name="link">
          <span {...stylex.props(linkBar.box, place.still)}>
            <LinkField defaultValue="https://example.com" aria-label="Link address" />
            <LinkBarButton title="Open link" aria-label="Open link">{GLYPH.link}</LinkBarButton>
            <LinkBarButton title="Remove link" aria-label="Remove link">{GLYPH.trash}</LinkBarButton>
          </span>
        </Line>
        <Line name="file"><FileButton title="Attach a file" onFiles={() => {}}>{GLYPH.plus}</FileButton></Line>
        <Line name="off screen"><OffscreenInput /><span>Holds the focus where nothing is drawn</span></Line>
        <Title title={title} save={setTitle} />
      </Section>
      <Section title="Switches">
        <Line name="switch"><Switch on={on} change={setOn} aria-label="On" /><Switch on={!on} change={(v) => setOn(!v)} aria-label="Off" /><Switch on disabled change={() => {}} aria-label="Disabled" /></Line>
        <Line name="small"><SwitchLabel><Switch small on={on} change={setOn} />Create more</SwitchLabel><Switch small on={!on} change={(v) => setOn(!v)} aria-label="Off" /></Line>
        <Line name="checkbox"><Checkbox defaultChecked aria-label="Checked" /><Checkbox aria-label="Unchecked" /></Line>
      </Section>
      <Section title="Settings">
        <Column width={640}>
          <SettingCard>
            <SettingRow id="set-theme" title="Theme" about="Which look the app takes"><SettingPick id="set-theme" menu>System</SettingPick></SettingRow>
            <SettingRow id="set-name" title="Name"><SettingInput id="set-name" defaultValue="luic" /></SettingRow>
            <SettingRow id="set-count" title="Rows in a list" about="A short input keeps its number to the right"><SettingInput id="set-count" short defaultValue="50" /></SettingRow>
            <SettingRow id="set-push" title="Notify this device"><Switch id="set-push" on={on} change={setOn} /></SettingRow>
          </SettingCard>
          <ul {...stylex.props(s.flat)}>
            <SettingRow flat id="set-out" title="Sign out" about="A flat row, with no card"><Button id="set-out">Sign out</Button></SettingRow>
          </ul>
        </Column>
      </Section>
    </>
  );
}

const s = stylex.create({
  field: { width: 200 },
  terminal: { width: 200, paddingInline: space["--space-8"], borderRadius: radius["--radius-control"], backgroundColor: color["--bg-raised"] },
  search: { width: 360, maxWidth: "100%" },
  flat: { margin: 0, padding: 0, listStyle: "none" },
});
