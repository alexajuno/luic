import * as stylex from "@stylexjs/stylex";
import { CARET, CHEVRON, GLYPH, PRIORITIES, PrioIcon, PULL_STATES, PullIcon, StateIcon, STATES, TRIANGLE } from "../../src";
import * as drawn from "../../src/drawn";
import * as linear from "../../src/linear";
import { media } from "../../src/media.stylex";
import { color, motion, part, radius, shadow, size, space, type } from "../../src/tokens.stylex";
import { Grid, Named, Section, Token } from "../frame";

const names = (group: object) => Object.keys(group).filter((k) => k.startsWith("--"));

export function Icons() {
  return (
    <Section title="Icons">
      <Grid>
        {Object.entries({ ...GLYPH, CARET, CHEVRON, TRIANGLE }).map(([n, g]) => <Named key={n} name={n}>{g}</Named>)}
        {STATES.map((st) => <Named key={st} name={`state, ${st}`}><StateIcon state={st} /></Named>)}
        {PRIORITIES.map((p) => <Named key={p} name={`priority, ${p}`}><PrioIcon level={p} /></Named>)}
        {PULL_STATES.map((st) => <Named key={st} name={`pull request, ${st}`}><PullIcon state={st} /></Named>)}
      </Grid>
    </Section>
  );
}

export function LinearIcons() {
  return <Section title="Linear's icons"><Grid>{Object.entries(linear).map(([n, g]) => <Named key={n} name={n}>{g}</Named>)}</Grid></Section>;
}

export function DrawnIcons() {
  return <Section title="Icons Linear lacks"><Grid>{Object.entries(drawn).map(([n, g]) => <Named key={n} name={n}>{g}</Named>)}</Grid></Section>;
}

export function Tokens() {
  return (
    <>
      <Section title="Colours"><Grid>{names(color).map((n) => <Token key={n} name={n}><span {...stylex.props(s.swatch, dyn.fill(`var(${n})`))} /></Token>)}</Grid></Section>
      <Section title="Shadows"><Grid>{names(shadow).map((n) => <Token key={n} name={n}><span {...stylex.props(s.swatch, dyn.shadow(`var(${n})`))} /></Token>)}</Grid></Section>
      <Section title="Type">
        {names(type).map((n) => (
          <Token key={n} name={n}>
            <span {...stylex.props(s.sample, n.startsWith("--font-size") ? dyn.size(`var(${n})`) : n.startsWith("--weight") ? dyn.weight(`var(${n})`) : dyn.family(`var(${n})`))}>The quick brown fox</span>
          </Token>
        ))}
      </Section>
      <Section title="Corners"><Grid>{names(radius).map((n) => <Token key={n} name={n}><span {...stylex.props(s.swatch, s.box, dyn.radius(`var(${n})`))} /></Token>)}</Grid></Section>
      <Section title="Sizes and space">{[...names(size), ...names(space)].map((n) => <Token key={n} name={n}><span {...stylex.props(s.rule, dyn.width(`min(var(${n}), 320px)`))} /></Token>)}</Section>
      <Section title="Motion and parts"><Grid>{[...names(motion), ...names(part)].map((n) => <Token key={n} name={n} />)}</Grid></Section>
    </>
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
  swatch: { flex: "none", width: 28, height: 28, borderWidth: 1, borderStyle: "solid", borderColor: color["--border-2"], borderRadius: radius["--radius-control"] },
  box: { backgroundColor: color["--bg-active"] },
  rule: { flex: "none", height: 8, borderRadius: radius["--radius-mark"], backgroundColor: color["--accent"] },
  sample: { width: { default: 260, [media.phone]: 180 }, flex: "none", overflow: "hidden", whiteSpace: "nowrap", color: color["--text-1"] },
});
