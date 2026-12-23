import * as stylex from "@stylexjs/stylex";
import { type PointerEvent, type ReactNode, useEffect, useRef, useState } from "react";
import { media } from "./media.stylex";
import { color, radius, space, type } from "./tokens.stylex";

export type GridBlock = { id: string; from: number; to: number; name: string; note?: string; detail?: string; fill?: stylex.StyleXStyles; planned?: boolean; lane?: number };
export type GridLane = { name: string; share: number };
export type GridColumn = { key: string; name: string; head?: ReactNode; today?: boolean; lanes?: GridLane[]; allDay?: string[]; blocks: GridBlock[] };
export type GridSpan = { column: string; from: number; to: number };

export type TimeGridProps = {
  label: string;
  columns: GridColumn[];
  first?: number;
  last?: number;
  hour?: number;
  step?: number;
  now?: number;
  draft?: (GridSpan & { name?: string }) | null;
  onDraft?: (span: GridSpan, at: Element) => void;
  onOpen?: (block: GridBlock, column: GridColumn, at: Element) => void;
  xstyle?: stylex.StyleXStyles;
};

export const clock = (minute: number) => `${Math.floor(minute / 60 + 24) % 24}:${String(((minute % 60) + 60) % 60).padStart(2, "0")}`;

export function packed(blocks: GridBlock[]) {
  const out = new Map<string, { left: number; width: number }>();
  let group: { block: GridBlock; at: number }[] = [], ends: number[] = [], until = -Infinity;
  const settle = () => {
    for (const { block, at } of group) {
      let wide = 1;
      while (at + wide < ends.length && !group.some((o) => o.at === at + wide && o.block.from < block.to && o.block.to > block.from)) wide++;
      out.set(block.id, { left: at / ends.length, width: wide / ends.length });
    }
    group = [];
    ends = [];
  };
  for (const block of [...blocks].sort((a, b) => a.from - b.from || b.to - a.to)) {
    if (block.from >= until) settle();
    const free = ends.findIndex((end) => end <= block.from), at = free < 0 ? ends.length : free;
    ends[at] = block.to;
    group.push({ block, at });
    until = Math.max(until, block.to);
  }
  settle();
  return out;
}

const SLIP = 4;
const TAP = 60;

export function TimeGrid({ label, columns, first = 0, last = 1440, hour = 40, step = 15, now, draft, onDraft, onOpen, xstyle }: TimeGridProps) {
  const [pull, setPull] = useState<GridSpan | null>(null);
  const press = useRef<{ column: string; y: number; minute: number; moved: boolean } | null>(null);
  const dragged = useRef(false);
  const hours = Array.from({ length: Math.floor(last / 60) - Math.ceil(first / 60) + 1 }, (_, i) => Math.ceil(first / 60) + i);
  const y = (minute: number) => ((Math.max(first, Math.min(last, minute)) - first) / 60) * hour;
  const spare = columns.some((c) => c.allDay?.length);
  const shown = pull ?? draft ?? null;

  useEffect(() => {
    if (!pull) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      e.stopPropagation();
      press.current = null;
      setPull(null);
    };
    addEventListener("keydown", onKey, true);
    return () => removeEventListener("keydown", onKey, true);
  }, [pull]);

  const minuteAt = (e: PointerEvent<HTMLElement>) => first + ((e.clientY - e.currentTarget.getBoundingClientRect().top) / hour) * 60;
  const spanTo = (minute: number): GridSpan => {
    const { column, minute: start } = press.current!;
    const from = Math.floor(Math.min(start, minute) / step) * step, to = Math.ceil(Math.max(start, minute) / step) * step;
    return { column, from: Math.max(first, from), to: Math.min(last, Math.max(from + step, to)) };
  };

  function down(e: PointerEvent<HTMLDivElement>, column: string) {
    dragged.current = false;
    if (!onDraft || e.button !== 0) return;
    press.current = { column, y: e.clientY, minute: minuteAt(e), moved: false };
  }

  function move(e: PointerEvent<HTMLDivElement>) {
    const p = press.current;
    if (!p || e.pointerType === "touch") return;
    if (!p.moved && Math.abs(e.clientY - p.y) < SLIP) return;
    if (!p.moved) e.currentTarget.setPointerCapture(e.pointerId);
    p.moved = dragged.current = true;
    setPull(spanTo(Math.max(first, Math.min(last, minuteAt(e)))));
  }

  function up(e: PointerEvent<HTMLDivElement>) {
    const p = press.current, box = e.currentTarget;
    if (!p) return;
    const onBlock = (e.target as Element).closest("[data-block]");
    if (!p.moved && (onBlock || Math.abs(e.clientY - p.y) >= SLIP)) { press.current = null; return; }
    const from = Math.min(last - step, Math.floor(p.minute / (TAP / 2)) * (TAP / 2));
    const span = p.moved ? spanTo(Math.max(first, Math.min(last, minuteAt(e)))) : { column: p.column, from: Math.max(first, from), to: Math.min(last, from + TAP) };
    press.current = null;
    setPull(span);
    requestAnimationFrame(() => {
      setPull(null);
      const at = box.querySelector("[data-draft]");
      if (at) onDraft?.(span, at);
    });
  }

  return (
    <div data-ui="time-grid" role="group" aria-label={label} {...stylex.props(s.grid, xstyle)}>
      <div {...stylex.props(s.heads)}>
        {columns.map((c) => (
          <div key={c.key} {...stylex.props(s.head, c.today && s.headOn)}>
            {c.lanes ? c.lanes.map((lane) => <span key={lane.name} {...stylex.props(s.laneName, dyn.share(lane.share))}>{lane.name}</span>) : c.head ?? c.name}
          </div>
        ))}
      </div>
      {spare && (
        <div {...stylex.props(s.heads, s.allDays)}>
          {columns.map((c) => <div key={c.key} {...stylex.props(s.allDay)}>{c.allDay?.map((name) => <span key={name} title={name} {...stylex.props(s.dayLong)}>{name}</span>)}</div>)}
        </div>
      )}
      <div {...stylex.props(s.body, dyn.tall(y(last)))}>
        {hours.map((h) => (
          <span key={h} aria-hidden="true" {...stylex.props(s.rule, dyn.top(y(h * 60)))}>{!(now !== undefined && Math.abs(y(now) - y(h * 60)) < 14) && <span {...stylex.props(s.hour)}>{clock(h * 60)}</span>}</span>
        ))}
        {now !== undefined && now >= first && now <= last && <span aria-hidden="true" {...stylex.props(s.now, dyn.top(y(now)))}><span {...stylex.props(s.nowText)}>{clock(now)}</span></span>}
        <div {...stylex.props(s.columns)}>
          {columns.map((c) => (
            <div key={c.key} role="group" aria-label={c.name} {...stylex.props(s.column)}
              onPointerDown={(e) => down(e, c.key)} onPointerMove={move} onPointerUp={up} onPointerCancel={() => { press.current = null; setPull(null); }}>
              <Blocks column={c} first={first} last={last} hour={hour} y={y} onOpen={onOpen && ((block, at) => { if (!dragged.current) onOpen(block, c, at); })} />
              {c.today && now !== undefined && now >= first && now <= last && <span aria-hidden="true" {...stylex.props(s.nowHere, dyn.top(y(now)))} />}
              {shown?.column === c.key && (
                <div data-draft="" {...stylex.props(s.draft, dyn.top(y(shown.from)), dyn.tall(Math.max(12, y(shown.to) - y(shown.from) - 2)))}>
                  {y(shown.to) - y(shown.from) >= 16 && <span {...stylex.props(s.line)}>{(!pull && draft?.name) || `${clock(shown.from)} to ${clock(shown.to)}`}</span>}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

type BlocksProps = { column: GridColumn; first: number; last: number; hour: number; y: (minute: number) => number; onOpen?: (block: GridBlock, at: Element) => void };

function Blocks({ column, first, last, y, onOpen }: BlocksProps) {
  const seen = column.blocks.filter((b) => b.to > first && b.from < last), lanes = column.lanes ?? [], whole = lanes.reduce((n, l) => n + l.share, 0);
  const inLane = (lane: number | undefined) => seen.filter((b) => (lanes.length ? b.lane : undefined) === lane);
  const groups = [undefined, ...lanes.keys()].map((lane) => ({
    lane, places: packed(inLane(lane)), blocks: inLane(lane),
    left: lane === undefined ? 0 : lanes.slice(0, lane).reduce((n, l) => n + l.share, 0) / whole, width: lane === undefined ? 1 : lanes[lane].share / whole,
  }));
  return groups.flatMap(({ blocks, places, left, width }) => blocks.map((b) => {
    const place = places.get(b.id)!, tall = Math.max(3, y(b.to) - y(b.from) - 2), Tag = onOpen ? "button" : "div";
    const when = `${clock(b.from)} to ${clock(b.to)}`;
    return (
      <Tag key={b.id} {...(onOpen && { type: "button", onClick: (e) => onOpen(b, e.currentTarget) })} data-block="" aria-label={`${b.name}, ${when}${b.note ? `, ${b.note}` : ""}`} title={`${b.name}, ${when}`}
        {...stylex.props(s.block, b.planned && s.planned, onOpen && s.press, tall < 22 && s.slim, dyn.top(y(b.from)), dyn.tall(tall), dyn.across(`${(left + place.left * width) * 100}%`, `calc(${place.width * width * 100}% - 3px)`))}>
        {!b.planned && <span aria-hidden="true" {...stylex.props(s.wash, b.fill)} />}
        <span aria-hidden="true" {...stylex.props(s.edge, b.fill)} />
        {tall >= 13 && <span {...stylex.props(s.words)}>
          <span {...stylex.props(s.line, s.name)}>{b.name}</span>
          {b.note && <span {...stylex.props(s.line, s.note, tall < 34 && s.roomy)}>{b.note}</span>}
          {tall >= 52 && <span {...stylex.props(s.line, s.dim)}>{when}</span>}
          {tall >= 72 && b.detail && <span {...stylex.props(s.line, s.dim)}>{b.detail}</span>}
        </span>}
      </Tag>
    );
  }));
}

const GUTTER = { default: "52px", [media.phone]: "46px" };
const narrow = "@container (max-width: 179px)";
const tiny = "@container (max-width: 56px)";

const s = stylex.create({
  grid: { fontFamily: type["--font"], fontSize: type["--font-size-xs"], fontVariantNumeric: "tabular-nums", color: color["--text-3"] },
  heads: { display: "flex", paddingLeft: GUTTER, borderBottomWidth: 1, borderBottomStyle: "solid", borderBottomColor: color["--border-2"] },
  head: {
    flex: "1 1 0%", display: "flex", alignItems: "center", minWidth: 0, height: 36, paddingLeft: { default: space["--space-8"], [media.phone]: space["--space-4"] }, boxSizing: "border-box",
    fontSize: { default: type["--font-size-sm"], [media.phone]: type["--font-size-xs"] }, fontWeight: type["--weight-medium"], whiteSpace: "nowrap", overflow: "hidden",
  },
  headOn: { color: color["--text-1"] },
  laneName: { minWidth: 0, overflow: "hidden", textOverflow: "ellipsis" },
  allDays: { minHeight: 26 },
  allDay: { flex: "1 1 0%", display: "flex", flexDirection: "column", gap: space["--space-2"], minWidth: 0, boxSizing: "border-box", paddingBlock: space["--space-4"], paddingRight: space["--space-4"], paddingLeft: 1 },
  dayLong: {
    paddingInline: space["--space-6"], borderRadius: radius["--radius-mark"], backgroundColor: color["--bg-active"], color: color["--text-2"], lineHeight: "18px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
  },
  body: { position: "relative", marginTop: space["--space-10"], marginBottom: space["--space-10"] },
  rule: { position: "absolute", left: GUTTER, right: 0, height: 1, backgroundColor: color["--border-2"], pointerEvents: "none" },
  hour: { position: "absolute", right: "100%", top: "50%", transform: "translateY(-50%)", marginRight: space["--space-8"], lineHeight: 1, color: color["--text-4"] },
  columns: { position: "absolute", top: 0, bottom: 0, left: GUTTER, right: 0, display: "flex" },
  column: {
    position: "relative", flex: "1 1 0%", minWidth: 0, containerType: "inline-size", userSelect: "none",
    borderLeftWidth: { default: 1, ":first-child": 0 }, borderLeftStyle: "solid", borderLeftColor: color["--border-2"],
  },
  block: {
    position: "absolute", display: "flex", alignItems: "flex-start", boxSizing: "border-box", marginTop: 1, marginLeft: 1, padding: `2px ${space["--space-4"]} 2px ${space["--space-8"]}`, borderWidth: 0, borderStyle: "solid", borderColor: color["--text-5"], borderRadius: radius["--radius-mark"],
    backgroundColor: color["--bg-card"], font: "inherit", lineHeight: "16px", textAlign: "left", color: color["--text-2"], overflow: "hidden", cursor: "default",
    outlineStyle: { default: "none", ":focus-visible": "solid" }, outlineWidth: 1, outlineColor: color["--accent"],
  },
  planned: { borderWidth: 1 },
  press: { cursor: "pointer", filter: { default: "none", ":hover": "brightness(1.12)" } },
  slim: { paddingBlock: 0 },
  wash: { position: "absolute", inset: 0, opacity: 0.22 },
  edge: { position: "absolute", top: 0, bottom: 0, left: 0, width: 3 },
  words: { position: "relative", flex: "1 1 0%", minWidth: 0, display: { default: "flex", [tiny]: "none" }, flexWrap: { default: "wrap", [narrow]: "nowrap" }, flexDirection: { default: "row", [narrow]: "column" }, columnGap: space["--space-8"] },
  line: { minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
  name: { flex: { default: "1 1 0%", [narrow]: "none" }, fontWeight: type["--weight-medium"], color: color["--text-1"] },
  note: { flex: "none" },
  roomy: { display: { default: "block", [narrow]: "none" } },
  dim: { flex: { default: "0 0 100%", [narrow]: "none" }, color: color["--text-3"] },
  draft: {
    position: "absolute", left: 1, right: 3, zIndex: 2, boxSizing: "border-box", marginTop: 1, paddingBlock: 1, paddingInline: space["--space-8"], borderRadius: radius["--radius-mark"], backgroundColor: color["--accent"],
    color: color["--btn-primary-text"], fontWeight: type["--weight-medium"], lineHeight: "16px", overflow: "hidden", pointerEvents: "none",
  },
  now: { position: "absolute", left: GUTTER, right: 0, height: 1, backgroundColor: color["--text-4"], pointerEvents: "none" },
  nowText: {
    position: "absolute", right: "100%", top: "50%", zIndex: 1, transform: "translateY(-50%)", marginRight: space["--space-4"], paddingInline: space["--space-4"], borderRadius: radius["--radius-mark"], backgroundColor: color["--text-1"],
    color: color["--bg-panel"], fontWeight: type["--weight-medium"], lineHeight: "16px",
  },
  nowHere: { position: "absolute", left: 0, right: 0, zIndex: 1, height: 2, marginTop: -1, borderRadius: radius["--radius-pill"], backgroundColor: color["--text-1"], pointerEvents: "none" },
});

const dyn = stylex.create({
  top: (v: number) => ({ top: v }),
  tall: (v: number) => ({ height: v }),
  share: (v: number) => ({ flexGrow: v, flexShrink: 1, flexBasis: 0 }),
  across: (left: string, width: string) => ({ left, width }),
});
