import * as stylex from "@stylexjs/stylex";
import { useState } from "react";
import {
  Button, Card, closeMenu, EventCard, EventLine, EventName, eventPop, EventWhen, GLYPH, type GridBlock, type GridColumn, type GridSpan, IconButton, MenuBox, type MonthDay, MonthGrid, openMenu, Swatch, type SwatchOption, SwatchPick, TimeGrid, toast,
} from "../../src";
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

const month = Array.from({ length: 35 }, (_, i): MonthDay => {
  const date = i - 1, out = date < 1 || date > 31, day = out ? (date < 1 ? 30 + date : date - 31) : date, past = !out && date < 17, working = i % 7 < 5;
  return {
    key: String(i), name: `Day ${day}`, date: day, out, today: date === 16,
    items: [
      ...(past && working ? [{ id: "work", name: "Work", note: `${6 + (i % 3)}h`, fill: fills.work }] : []), ...(past ? [{ id: "guitar", name: "Guitar", note: `${1 + (i % 2)}h`, fill: fills.study }] : []),
      ...(date === 12 ? ["Breakfast", "Market", "Film", "Dinner with Ada", "A long walk home", "Reading"].map((name) => ({ id: name, name, note: "1h", fill: fills.rest })) : []),
      ...(date === 18 ? [{ id: "dentist", name: "Dentist", note: "14:00", planned: true }] : []), ...(date === 24 ? [{ id: "holiday", name: "Public holiday", planned: true }] : []),
    ],
  };
});

type Kind = keyof typeof fills;
const KINDS: SwatchOption<Kind>[] = [{ key: "work", name: "Work", fill: fills.work }, { key: "study", name: "Study", fill: fills.study }, { key: "rest", name: "Rest", fill: fills.rest }, { key: "sleep", name: "Sleep", fill: fills.sleep }];
type Drawn = GridSpan & { name: string; kind: Kind };
const long = (from: number, to: number) => `${Math.floor((to - from) / 60)}h${(to - from) % 60 ? ` ${(to - from) % 60}m` : ""}`;

function NewEvent({ span, changed, add }: { span: GridSpan; changed?: (drawn: Drawn) => void; add: (drawn: Drawn) => void }) {
  const [drawn, setDrawn] = useState<Drawn>({ ...span, name: "", kind: "work" });
  const change = (to: Partial<Drawn>) => { const next = { ...drawn, ...to }; setDrawn(next); changed?.(next); };
  return (
    <EventCard onSubmit={() => { if (drawn.name.trim()) add(drawn); }} foot={<>
      <SwatchPick label="Kind" options={KINDS} value={drawn.kind} onPick={(kind) => change({ kind })} />
      <Button type="submit" size="sm" variant="primary" disabled={!drawn.name.trim()}>Create</Button>
    </>}>
      <EventName autoFocus={changed !== undefined} aria-label="Name" placeholder="Event name" value={drawn.name} onChange={(e) => change({ name: e.target.value })} />
      <EventWhen day={NAMES[Number(span.column)]} from={drawn.from} to={drawn.to} length={long(drawn.from, drawn.to)} onChange={(from, to) => change({ from, to })} onDay={() => {}} />
    </EventCard>
  );
}

export function Calendar() {
  const [week, setWeek] = useState(WEEK), [draft, setDraft] = useState<Drawn | null>(null);
  const columns = week.map((entries, i): GridColumn => ({ key: String(i), name: NAMES[i], today: i === 2, allDay: i === 3 ? ["Public holiday"] : [], blocks: entries.map(block) }));
  const create = (span: GridSpan, at: Element) => {
    setDraft({ ...span, name: "", kind: "work" });
    openMenu({
      anchor: at, beside: true, xstyle: eventPop.box, items: () => [], onClose: () => setDraft(null),
      render: () => <NewEvent span={span} changed={setDraft} add={(d) => {
        closeMenu();
        setWeek((was) => was.map((day, i) => (String(i) === d.column ? [...day, [d.from, d.to, d.name.trim(), d.kind] as Entry] : day)));
      }} />,
    });
  };
  return (
    <Section title="Time grid">
      <div {...stylex.props(s.cards)}>
        <MenuBox xstyle={[eventPop.box, s.still]}><NewEvent span={{ column: "2", from: 840, to: 930 }} add={(d) => toast(`Created ${d.name}`)} /></MenuBox>
        <MenuBox xstyle={[eventPop.box, s.still]}>
          <EventCard foot={<><span {...stylex.props(s.kind)}><Swatch fill={fills.rest} />Rest</span><IconButton size="sm" label="Remove" icon={GLYPH.trash} /></>}>
            <EventName readOnly aria-label="Name" value="Dinner with Ada" />
            <EventWhen day="Fri 11" from={1080} to={1200} length="2h" />
            <EventLine icon={GLYPH.pin}>The long table</EventLine>
          </EventCard>
        </MenuBox>
      </div>
      <Card flush><TimeGrid label="A week" columns={columns} first={360} last={1380} hour={36} now={735} draft={draft && { ...draft, fill: fills[draft.kind] }} onDraft={create} onOpen={(b) => toast(`Opened ${b.name}`)} /></Card>
      <Card flush xstyle={s.day}><MonthGrid label="A month" heads={["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]} days={month} onOpen={(d) => toast(`Opened ${d.name}`)} /></Card>
      <Card flush xstyle={[s.day, s.filled]}>
        <TimeGrid fit label="A day" first={480} last={1080} hour={36} columns={[{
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
  filled: { height: 480 },
  cards: { display: "flex", flexWrap: "wrap", gap: space["--space-16"], marginBottom: space["--space-16"] },
  still: { position: "static" },
  kind: { display: "inline-flex", alignItems: "center", gap: space["--space-6"], paddingInline: space["--space-6"], fontSize: type["--font-size-xs"], fontWeight: type["--weight-medium"], color: color["--text-1"] },
});
