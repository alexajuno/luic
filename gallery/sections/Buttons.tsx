import * as stylex from "@stylexjs/stylex";
import { useState } from "react";
import {
  BareButton, BarButton, BarPill, Button, CARET, CheckChip, CountPill, FloatPill, FoldButton, FoldToggle, foldHead, FootChip, FootPill, GLYPH, HeadTab, IconButton, LineButton,
  QuietButton, RailMark, RingButton, RoundButton, Segment, SelectButton, ShowLinesButton, StripPart, ToggleButton, toolbar, ToolbarButton, ViewButton, ViewDot,
} from "../../src";
import { color, space, type } from "../../src/tokens.stylex";
import { Line, place, Section } from "../frame";

export function Buttons() {
  const [span, setSpan] = useState("Week"), [flip, setFlip] = useState(true), [tick, setTick] = useState(true), [open, setOpen] = useState(true);
  return (
    <>
      <Section title="Button">
        {(["default", "soft", "primary", "ghost"] as const).map((v) => (
          <Line key={v} name={v}>
            {(["sm", "md", "lg"] as const).map((z) => <Button key={z} variant={v} size={z}>Size {z}</Button>)}
            <Button variant={v} icon={GLYPH.plus}>With icon</Button>
            <Button variant={v} disabled>Disabled</Button>
          </Line>
        ))}
        <Line name="bare"><BareButton>Only its text</BareButton></Line>
        <Line name="quiet">{(["more", "line", "step", "bare", "head"] as const).map((k) => <QuietButton key={k} kind={k}>{`Quiet, ${k}`}</QuietButton>)}</Line>
      </Section>
      <Section title="Icon button">
        <Line name="size">{(["xs", "sm", "md"] as const).map((z) => <IconButton key={z} size={z} label={`Size ${z}`} icon={GLYPH.sliders} />)}</Line>
        <Line name="state">
          <IconButton label="Round" round icon={GLYPH.search} />
          <IconButton label="Soft" round soft icon={GLYPH.search} />
          <IconButton label="On" on icon={GLYPH.sliders} />
          <IconButton label="Disabled" disabled icon={GLYPH.trash} />
        </Line>
        <Line name="ring">
          <RingButton type="button" label="Copy link" icon={GLYPH.link} />
          <RingButton type="button" label="Copy ID" icon={GLYPH.id} />
          <RingButton type="button" text="Agent" label="Open the chat" icon={GLYPH.chat} />
          <RingButton type="button" disabled label="Disabled" icon={GLYPH.branch} />
        </Line>
        <Line name="round">
          <RoundButton kind="ghost" title="Dictate" icon={GLYPH.mic} />
          <RoundButton kind="stop" title="Stop" icon={GLYPH.stop} />
          <RoundButton kind="send" title="Send" icon={GLYPH.send} />
          <RoundButton kind="send" small disabled title="Send" icon={GLYPH.send} />
        </Line>
        <Line name="view">
          <ViewButton title="New">{GLYPH.plus}</ViewButton>
          <ViewButton title="Display options">{GLYPH.sliders}<ViewDot /></ViewButton>
          <span>Jump to latest<ViewDot inline /></span>
        </Line>
        <Line name="tab"><HeadTab on icon={GLYPH.chat} title="Chat" /><HeadTab on={false} icon={GLYPH.changes} title="Changes" /></Line>
      </Section>
      <Section title="Choices">
        <Line name="segment">
          <span role="radiogroup" aria-label="Span" {...stylex.props(s.picks)}>{["Day", "Week", "Month"].map((n) => <Segment key={n} on={span === n} onClick={() => setSpan(n)}>{n}</Segment>)}</span>
        </Line>
        <Line name="toggle"><ToggleButton on={flip} onClick={() => setFlip(!flip)}>Read mode</ToggleButton></Line>
        <Line name="check"><CheckChip on={tick} change={setTick}>Reviewed</CheckChip><CheckChip on={!tick} change={(on) => setTick(!on)}>Not reviewed</CheckChip></Line>
        <Line name="select"><SelectButton>Status</SelectButton></Line>
      </Section>
      <Section title="Pills and bars">
        <Line name="bar">
          <BarButton>Clear</BarButton>
          <BarButton tone="strong">Reset</BarButton>
          <BarButton tone="strong" text="sm">Clear filters</BarButton>
          <BarButton round aria-label="Add filter">{GLYPH.plus}</BarButton>
          <BarButton round tone="dim" aria-label="Reverse the order">{GLYPH.up}</BarButton>
        </Line>
        <Line name="pill">
          <BarPill title="Files" icon={GLYPH.files} count={10}>Files</BarPill>
          <BarPill title="Files" icon={GLYPH.files} count={10} on>Files</BarPill>
          <BarPill round title="Previous" icon={GLYPH.up} />
          <CountPill count={2}>Submit review</CountPill>
          <FloatPill icon={GLYPH.messages}>Your messages</FloatPill>
        </Line>
        <Line name="foot">
          <FootChip>{GLYPH.folder}Folder</FootChip>
          <FootChip kind="model">Model</FootChip>
          <FootChip kind="model" open>Open</FootChip>
          <FootChip raised>Raised</FootChip>
        </Line>
        <Line name="strip"><StripPart wide>3 of 5 tasks</StripPart><StripPart after on>2 working</StripPart><StripPart after>1 running</StripPart></Line>
        <Line name="toolbar">
          <span {...stylex.props(toolbar.box, place.still)}>
            <ToolbarButton title="Bold" aria-label="Bold"><b>B</b></ToolbarButton>
            <ToolbarButton on title="Italic" aria-label="Italic"><i>I</i></ToolbarButton>
            <ToolbarButton title="Strikethrough" aria-label="Strikethrough"><s>S</s></ToolbarButton>
          </span>
        </Line>
        <div {...stylex.props(s.anchor)}><FootPill>{GLYPH.down}Jump to latest</FootPill></div>
      </Section>
      <Section title="Folds">
        <Line name="button"><FoldButton open={open} caret={CARET} onClick={() => setOpen(!open)}>{open ? "Fold the earlier messages" : "2 earlier messages"}</FoldButton></Line>
        <Line name="heading"><span {...stylex.props(s.fold, foldHead.head, stylex.defaultMarker())}><FoldToggle open={open} onClick={() => setOpen(!open)} />A section</span></Line>
        <Line name="line"><span {...stylex.props(s.wide)}><LineButton icon={GLYPH.check} quote="The words of its first comment">Resolved</LineButton></span></Line>
        <Line name="lines">
          {([["openDown", "Show 20 more lines down"], ["openUp", "Show 20 more lines up"], ["openAll", "Show the 12 unchanged lines"]] as const).map(([g, title]) => <span key={g} {...stylex.props(s.lines)}><ShowLinesButton title={title} aria-label={title}>{GLYPH[g]}</ShowLinesButton></span>)}
        </Line>
        <Line name="rail"><span {...stylex.props(s.rail)}><RailMark label="Read" state="read" /><RailMark label="Being read" state="on" /><RailMark label="Ahead" state="ahead" /></span></Line>
      </Section>
    </>
  );
}

const s = stylex.create({
  picks: { display: "flex", gap: space["--space-4"] },
  anchor: { position: "relative", height: 1, marginTop: 56 },
  fold: { marginLeft: space["--space-24"], fontSize: type["--font-size-xl"], fontWeight: type["--weight-semibold"], color: color["--text-1"] },
  wide: { width: 480, maxWidth: "100%" },
  lines: { width: 48 },
  rail: { display: "flex", flexDirection: "column", alignItems: "flex-end", "--pitch": "8px" },
});
