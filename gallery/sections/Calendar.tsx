import * as stylex from "@stylexjs/stylex";
import { type FormEvent, useState } from "react";
import { Button, Card, clock, closeMenu, type GridBlock, type GridColumn, type GridSpan, openMenu, TextField, TimeGrid, toast } from "../../src";
import { color, space, type } from "../../src/tokens.stylex";
import { Section } from "../frame";

const fills = stylex.create({
  work: { backgroundColor: color["--label-0"] },
  study: { backgroundColor: color["--label-1"] },
  rest: { backgroundColor: color["--label-4"] },
  sleep: { backgroundColor: color["--label-7"] },
});
type Entry = [from: number, to: number, name: string, fill: keyof typeof fills, planned?: boolean];
const NAMES = ["Mon 7", "Tue 8", "Wed 9", "Thu 10", "Fri 11", "Sat 12", "Sun 13"];
const WEEK: Entry[][] = [
  [[360, 420, "Sleep", "sleep"], [540, 720, "Release notes", "work"], [600, 660, "Planning", "work", true], [780, 1020, "Importer", "work"], [1200, 1320, "Guitar", "study"]],
  [[360, 435, "Sleep", "sleep"], [540, 705, "Importer", "work"], [765, 780, "Mail", "rest"], [795, 960, "Review", "work"], [885, 945, "Interview", "work"], [1230, 1350, "Film", "rest"]],
  [[360, 410, "Sleep", "sleep"], [525, 690, "Search", "work"], [840, 900, "Dentist", "rest", true]],
  [[600, 660, "Planning", "work", true]], [[1080, 1200, "Dinner with Ada", "rest", true]], [], [],
];
const block = ([from, to, name, fill, planned]: Entry, i: number): GridBlock => ({ id: `${i} ${name}`, from, to, name, note: `${Math.round((to - from) / 6) / 10}h`, fill: fills[fill], planned });

function Naming({ span, add }: { span: GridSpan; add: (name: string) => void }) {
  const [name, setName] = useState("");
  const send = (e: FormEvent) => { e.preventDefault(); if (name.trim()) { closeMenu(); add(name.trim()); } };
  return (
    <form onSubmit={send} {...stylex.props(s.form)}>
      <TextField autoFocus aria-label="Name" placeholder="Event name" value={name} onChange={(e) => setName(e.target.value)} />
      <div {...stylex.props(s.foot)}>{clock(span.from)} to {clock(span.to)}<Button type="submit" variant="primary" disabled={!name.trim()} xstyle={s.add}>Create event</Button></div>
    </form>
  );
}

export function Calendar() {
  const [week, setWeek] = useState(WEEK), [draft, setDraft] = useState<GridSpan | null>(null);
  const columns = week.map((entries, i): GridColumn => ({ key: String(i), name: NAMES[i], today: i === 2, allDay: i === 3 ? ["Public holiday"] : [], blocks: entries.map(block) }));
  const create = (span: GridSpan, at: Element) => {
    setDraft(span);
    openMenu({
      anchor: at, beside: true, width: 264, items: () => [], onClose: () => setDraft(null),
      render: () => <Naming span={span} add={(name) => setWeek((was) => was.map((day, i) => (String(i) === span.column ? [...day, [span.from, span.to, name, "work", true] as Entry] : day)))} />,
    });
  };
  return (
    <Section title="Time grid">
      <Card flush><TimeGrid label="A week" columns={columns} first={360} last={1380} hour={36} now={735} draft={draft} onDraft={create} onOpen={(b) => toast(`Opened ${b.name}`)} /></Card>
      <Card flush xstyle={s.day}>
        <TimeGrid label="A day" first={480} last={1080} hour={44} columns={[{
          key: "day", name: "A day", lanes: [{ name: "Laptop", share: 3 }, { name: "Phone", share: 2 }],
          blocks: [
            { ...block([540, 720, "Release notes", "work"], 0), lane: 0, detail: "then the importer" }, { ...block([600, 640, "Messages", "rest"], 1), lane: 1 },
            block([735, 800, "Lunch with Lin", "rest"], 2), { ...block([810, 1020, "Importer", "work"], 3), lane: 0 }, { ...block([900, 915, "Mail", "rest"], 4), lane: 1 },
          ],
        }]} />
      </Card>
    </Section>
  );
}

const s = stylex.create({
  day: { marginTop: space["--space-12"] },
  form: { display: "flex", flexDirection: "column", gap: space["--space-10"], paddingTop: space["--space-10"], paddingBottom: space["--space-6"], paddingInline: space["--space-10"] },
  foot: { display: "flex", alignItems: "center", fontSize: type["--font-size-xs"], color: color["--text-3"], fontVariantNumeric: "tabular-nums" },
  add: { marginLeft: "auto" },
});
