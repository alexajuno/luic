import * as stylex from "@stylexjs/stylex";
import { useState } from "react";
import { BarChart, Card, LineChart, Metric, PrioIcon, type Series, Swatch, Table, TableCell, TableHead, TableRow } from "../../src";
import { color, space } from "../../src/tokens.stylex";
import { Section } from "../frame";

const fills = stylex.create({
  done: { backgroundColor: color["--label-0"] },
  progress: { backgroundColor: color["--label-3"] },
  todo: { backgroundColor: color["--label-7"] },
});
const SERIES: Series[] = [{ key: "done", name: "Done", fill: fills.done }, { key: "progress", name: "In Progress", fill: fills.progress }, { key: "todo", name: "Todo", fill: fills.todo }];
const ink = stylex.create({ scope: { color: color["--text-3"] }, started: { color: color["--label-3"] }, done: { color: color["--label-0"] } });
const DAYS = Array.from({ length: 15 }, (_, i) => `Day ${i}`);
const SCOPE = [18, 18, 19, 21, 21, 21, 22, 24, 24, 24, 24, null, null, null, null], DONE = [0, 1, 1, 3, 6, 6, 7, 10, 12, 13, 15, null, null, null, null];
const ROWS: [string, number, number, number][] = [["Ada", 26, 4, 3], ["Lin", 21, 6, 8], ["Sam", 14, 2, 11], ["Mai", 9, 5, 2], ["Tom", 6, 1, 7], ["Eve", 3, 0, 1]];
const BARS = ROWS.map(([name, done, progress, todo]) => ({ key: name, label: name, values: { done, progress, todo } }));

export function Data() {
  const [picked, setPicked] = useState<string | null>(null);
  const pick = (name: string) => setPicked(picked === name ? null : name);
  return (
    <Section title="Data">
      <div {...stylex.props(s.grid)}>
        <Card title="Issues by assignee" xstyle={s.wide}><BarChart label="Issues by assignee" series={SERIES} bars={BARS} picked={picked} onPick={pick} /></Card>
        <Card title="Wide columns" xstyle={s.wide}><BarChart wide label="Issues by assignee, wide" series={SERIES} bars={BARS} /></Card>
        <Card title="Cycle 42" xstyle={s.wide}>
          <LineChart label="Cycle 42" names={DAYS} ticks={[{ at: 0, label: "3 Mar" }, { at: 7, label: "10 Mar" }, { at: 14, label: "17 Mar" }]} lines={[
            { key: "scope", name: "Scope", ink: ink.scope, values: SCOPE }, { key: "target", name: "Target", ink: ink.done, values: DAYS.map((_, i) => Math.round((24 * i) / 1.4) / 10), dashed: true },
            { key: "done", name: "Completed", ink: ink.done, values: DONE, area: true },
          ]} />
        </Card>
        <Metric title="Median triage time" value="58m" note="over the last 30 days" />
        <Card title="Issues by assignee" flush xstyle={s.wide}>
          <Table label="Issues by assignee" head={<><TableHead>Assignee</TableHead>{SERIES.map((one) => <TableHead key={one.key}><span {...stylex.props(s.key)}><Swatch fill={one.fill} />{one.name}</span></TableHead>)}</>}>
            {ROWS.map(([name, ...counts]) => <TableRow key={name} on={picked === name} onClick={() => pick(name)}><TableCell dim>{name}</TableCell>{counts.map((n, i) => <TableCell key={i}>{n}</TableCell>)}</TableRow>)}
          </Table>
        </Card>
        <Card title="Current open bugs" flush>
          <Table label="Current open bugs" head={<><TableHead>Priority</TableHead><TableHead>Count</TableHead></>}>
            {([["high", 1], ["medium", 11], ["low", 14], ["none", 9]] as const).map(([level, n]) => <TableRow key={level}><TableCell><span {...stylex.props(s.key)}><PrioIcon level={level} />{level}</span></TableCell><TableCell>{n}</TableCell></TableRow>)}
          </Table>
        </Card>
      </div>
    </Section>
  );
}

const s = stylex.create({
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: space["--space-12"] },
  wide: { gridColumn: { default: "span 2", "@media (max-width: 640px)": "auto" } },
  key: { display: "inline-flex", verticalAlign: "bottom", alignItems: "center", gap: space["--space-6"] },
});
