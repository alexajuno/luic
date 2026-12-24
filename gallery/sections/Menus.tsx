import { type MouseEvent, useLayoutEffect, useRef, useState } from "react";
import {
  Button, confirm, CreateCard, CreateChip, CreateForm, CreateHint, CreateNote, type CreateTab, CreateTitle, DatePick, datePicker, datePop, dayText, GLYPH, MenuBox, MenuFoot, MenuFootButton, type MenuItem, MenuItems, MenuList, openCommands, openMenu,
  openViewer, OptionPicks, OptionRule, OptionsBox, optionsPop, OptionSwitch, type Shortcut, StateIcon, tipOf, tipSample, Toast, toast, toggled, useShortcuts,
} from "../../src";
import { Line, place, Section } from "../frame";

const ITEMS: MenuItem[] = [
  { group: 0, heading: "Status", icon: <StateIcon state="backlog" />, label: "Backlog", hint: 1, current: true },
  { group: 0, icon: <StateIcon state="running" />, label: "In Progress", hint: 2 },
  { group: 1, icon: GLYPH.pencil, label: "Rename", hint: "R" },
  { group: 1, icon: GLYPH.pin, label: "Move to", more: true },
  { group: 2, label: "Show sub-issues", toggle: () => {}, checked: true },
  { group: 2, label: "Show empty groups", toggle: () => {} },
  { group: 3, label: "luic", sub: "with a second line, and a word found", subMarks: [[27, 31]] },
];
const COMMANDS: Shortcut[] = [
  { group: "Navigation", icon: GLYPH.inbox, name: "Go to inbox", keys: "G I", run: () => toast("Gone to the inbox") },
  { group: "Navigation", icon: GLYPH.sliders, name: "Open settings", keys: "Ctrl ,", run: () => toast("Opened the settings") },
  { group: "Issues", icon: GLYPH.plus, name: "Create issue", keys: "C", run: () => toast("Issue created", { label: "Undo", kbd: "Ctrl Z", run: () => {} }) },
];
const SHOWN: MenuItem[] = COMMANDS.map(({ group, icon, name, keys, run }) => ({ group: Number(group === "Issues"), heading: group, icon, label: name, keys: keys.split(" "), run }));
const STATES = ["Backlog", "Todo", "In Progress", "Done", "Canceled"];
const found = (all: MenuItem[], query: string) => all.filter((item) => item.label.toLowerCase().includes(query.toLowerCase()));

const status = (e: MouseEvent<HTMLElement>) => {
  if (toggled(e.currentTarget)) return;
  openMenu({ anchor: e.currentTarget, filter: "keys", placeholder: "Change status…", kbd: "S", items: (query) => found(STATES.map((label, i) => ({ label, num: i + 1, hint: i + 1, current: !i, run: () => toast(`Moved to ${label}`) })), query) });
};
const drawing = (words: string, fill: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="640" height="400"><rect width="640" height="400" rx="12" fill="${fill}"/><text x="320" y="210" fill="white" font-family="sans-serif" font-size="28" text-anchor="middle">${words}</text></svg>`)}`;

export function Menus() {
  useShortcuts([{ name: "Command menu", keys: "Ctrl K", run: () => openCommands(COMMANDS) }, ...COMMANDS]);
  return (
    <>
      <Section title="Menu">
        <Line name="open">
          <Button onClick={status}>Pick a status</Button>
          <Button title={tipOf({ name: "Command menu", keys: "Ctrl K" })} onClick={() => openCommands(COMMANDS)}>Command menu</Button>
          <Button onClick={(e) => confirm({ anchor: e.currentTarget, text: "Delete this issue? It stays in the trash for 30 days.", label: "Delete", run: () => toast("Issue deleted") })}>Ask first</Button>
          <Button onClick={(e) => datePicker({ anchor: e.currentTarget, title: "Target date", current: null, set: (text) => toast(text ? `Set to ${text}` : "Date removed") })}>Pick a date</Button>
          <Button onClick={() => openViewer([{ src: drawing("The first picture", "steelblue"), alt: "The first picture" }, { src: drawing("The second", "seagreen"), alt: "The second" }])}>View pictures</Button>
        </Line>
        <Line name="list">
          <MenuBox xstyle={place.still}><MenuList><MenuItems items={ITEMS} at={1} /></MenuList></MenuBox>
          <MenuBox xstyle={place.still}><MenuList><MenuItems items={[]} at={0} /></MenuList></MenuBox>
        </Line>
        <Line name="command">
          <MenuBox command xstyle={place.still}><MenuList><MenuItems items={SHOWN} at={0} /></MenuList><MenuFoot><MenuFootButton>Open</MenuFootButton></MenuFoot></MenuBox>
        </Line>
      </Section>
      <Section title="Create card">
        <Line name="open"><Create /></Line>
      </Section>
      <Section title="Display options">
        <Line name="box"><MenuBox xstyle={[optionsPop.box, place.still]}><Options /></MenuBox></Line>
      </Section>
      <Section title="Date picker">
        <Line name="pick">
          <MenuBox xstyle={[datePop.box, place.still]}><DatePick focus={false} o={{ title: "Due date", current: `${dayText(new Date())}T20:00`, kinds: ["day"], time: true, set: () => {} }} /></MenuBox>
          <MenuBox xstyle={[datePop.box, place.still]}><DatePick focus={false} o={{ title: "Target date", current: `${new Date().getFullYear() + 1}-Q2`, set: () => {} }} /></MenuBox>
        </Line>
      </Section>
      <Section title="Tooltip and toast">
        <Line name="tooltip"><Tip title="Filter  F" /><Tip title="Go to inbox  G then I" /><Tip title={"Chat  1\nChanges  2\nIssue  3"} /><Tip title="Over a group  T" raised /></Line>
        <Line name="toast"><Toast text="Moved to Done" xstyle={place.still} /><Toast text="Issue deleted" action={{ label: "Undo", kbd: "Ctrl Z", run: () => {} }} xstyle={place.still} /></Line>
      </Section>
    </>
  );
}

const TABS: CreateTab<"issue" | "project">[] = [{ key: "issue", name: "Issue", icon: GLYPH.circle }, { key: "project", name: "Project", icon: GLYPH.calendar }];

function Create() {
  const [open, setOpen] = useState(false), [tab, setTab] = useState<"issue" | "project">("issue"), [name, setName] = useState(""), [fault, setFault] = useState("");
  const add = () => { if (!name.trim()) return setFault("Give it a name first."); setFault(""); setOpen(false); setName(""); toast(`Created ${name.trim()}`); };
  return (
    <>
      <Button onClick={() => setOpen(true)}>Create new</Button>
      <CreateCard open={open} label="Create new" tabs={TABS} tab={tab} onTab={setTab} onClose={() => setOpen(false)}>
        <CreateForm onSubmit={add} fault={fault} foot={<Button type="submit" size="sm" variant="primary">Create {tab}</Button>}
          chips={<><CreateChip icon={<StateIcon state="todo" />} title="Change the status" onClick={status}>Todo</CreateChip><CreateChip icon={GLYPH.clock}>10:00<CreateHint>1h</CreateHint></CreateChip></>}>
          <CreateTitle key={tab} autoFocus aria-label="Name" placeholder={tab === "issue" ? "Issue title" : "Project name"} value={name} onChange={(e) => setName(e.target.value)} />
          <CreateNote aria-label="Description" placeholder="Add description…" />
        </CreateForm>
      </CreateCard>
    </>
  );
}

function Options() {
  const [shape, setShape] = useState<"list" | "board">("list"), [subs, setSubs] = useState(true), [empty, setEmpty] = useState(false);
  return (
    <OptionsBox onReset={() => { setShape("list"); setSubs(true); setEmpty(false); }}>
      <OptionPicks label="Layout" value={shape} onPick={setShape} options={[{ key: "list", name: "List" }, { key: "board", name: "Board" }]} />
      <OptionRule />
      <OptionSwitch label="Show sub-issues" on={subs} change={setSubs} />
      <OptionSwitch label="Show empty groups" on={empty} change={setEmpty} />
    </OptionsBox>
  );
}

function Tip({ title, raised }: { title: string; raised?: boolean }) {
  const box = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => { box.current!.replaceChildren(tipSample(title, raised)); }, [title, raised]);
  return <span ref={box} />;
}
