import * as stylex from "@stylexjs/stylex";
import { useLayoutEffect, useRef, useState } from "react";
import { media } from "./media.stylex";
import { color, motion, radius, space, type } from "./tokens.stylex";

export type MonthItem = { id: string; name: string; note?: string; fill?: stylex.StyleXStyles; planned?: boolean };
export type MonthDay = { key: string; name: string; date: number; today?: boolean; out?: boolean; items: MonthItem[] };
export type MonthGridProps = { label: string; heads: string[]; days: MonthDay[]; most?: number; fit?: boolean; turn?: number; onOpen: (day: MonthDay) => void; xstyle?: stylex.StyleXStyles };

const HEAD = 36, DATE = 36, LINE = 20, SLIDE = 28;

export function MonthGrid({ label, heads, days, most: listed = 6, fit, turn = 0, onOpen, xstyle }: MonthGridProps) {
  const root = useRef<HTMLDivElement>(null), [room, setRoom] = useState(0), weeks = Math.ceil(days.length / 7), first = days[0]?.key;
  useLayoutEffect(() => {
    if (!fit) return;
    const measure = () => setRoom(root.current!.clientHeight - HEAD);
    measure();
    const seen = new ResizeObserver(measure);
    seen.observe(root.current!);
    return () => seen.disconnect();
  }, [fit]);
  const most = fit && room > 0 ? Math.max(2, Math.floor((room / weeks - DATE) / LINE)) : listed;
  return (
    <div ref={root} data-ui="month-grid" role="group" aria-label={label} {...stylex.props(s.grid, fit && s.fit, dyn.turn(`${turn * SLIDE}px`), xstyle)}>
      {heads.map((name) => <span key={name} {...stylex.props(s.head)}>{name}</span>)}
      {days.map((day) => {
        const shown = day.items.length > most ? day.items.slice(0, most - 1) : day.items, more = day.items.length - shown.length;
        return (
          <button key={`${first} ${day.key}`} type="button" aria-label={[day.name, ...day.items.map((i) => (i.note ? `${i.name} ${i.note}` : i.name))].join(", ")} onClick={() => onOpen(day)} {...stylex.props(s.day, fit && s.short)}>
            <span {...stylex.props(s.date, day.out && s.out, day.today && s.today)}>{day.date}</span>
            <span {...stylex.props(s.items, day.out && s.faint)}>
              {shown.map((i) => (
                <span key={i.id} title={i.name} {...stylex.props(s.item, i.planned && s.planned)}>
                  <span {...stylex.props(s.edge, i.fill)} /><span {...stylex.props(s.name)}>{i.name}</span>{i.note && <span {...stylex.props(s.note)}>{i.note}</span>}
                </span>
              ))}
              {more > 0 && <span {...stylex.props(s.more)}>{more} more</span>}
            </span>
          </button>
        );
      })}
    </div>
  );
}

const tiny = "@container (max-width: 72px)";
const narrow = "@container (max-width: 109px)";

const enters = stylex.keyframes({ from: { opacity: 0, translate: "var(--grid-turn) 0" } });

const s = stylex.create({
  fit: { gridTemplateRows: "auto", gridAutoRows: "minmax(0, 1fr)", boxSizing: "border-box", height: "100%", overflowX: "hidden", overflowY: "auto" },
  short: { minHeight: { default: 88, [media.phone]: 64 }, overflow: "hidden" },
  grid: { display: "grid", gridTemplateColumns: "repeat(7, minmax(0, 1fr))", fontFamily: type["--font"], fontSize: type["--font-size-xs"], fontVariantNumeric: "tabular-nums", color: color["--text-3"] },
  head: { boxSizing: "border-box", height: 36, paddingInline: space["--space-8"], fontSize: { default: type["--font-size-sm"], [media.phone]: type["--font-size-xs"] }, fontWeight: type["--weight-medium"], lineHeight: "36px", overflow: "hidden", whiteSpace: "nowrap" },
  day: {
    display: "flex", flexDirection: "column", alignItems: "stretch", gap: space["--space-4"], boxSizing: "border-box", minWidth: 0, minHeight: { default: 148, [media.phone]: 72 }, margin: 0, paddingBlock: space["--space-6"], paddingInline: space["--space-4"],
    containerType: "inline-size", borderWidth: 0, borderTopWidth: 1, borderLeftWidth: { default: 1, ":nth-child(7n + 1)": 0 }, borderStyle: "solid", borderColor: color["--border-2"], backgroundColor: { default: "transparent", ":hover": color["--row-hover"] },
    font: "inherit", textAlign: "left", color: "inherit", cursor: "pointer", outlineStyle: { default: "none", ":focus-visible": "solid" }, outlineWidth: 1, outlineOffset: -1, outlineColor: color["--accent"],
    transitionProperty: "background-color", transitionDuration: motion["--duration-quick"], animationName: { default: enters, [media.still]: "none" }, animationDuration: "0.28s", animationTimingFunction: motion["--ease-glide"],
  },
  date: { alignSelf: "flex-start", boxSizing: "border-box", minWidth: 20, paddingInline: space["--space-4"], borderRadius: radius["--radius-pill"], fontWeight: type["--weight-medium"], lineHeight: "20px", textAlign: "center", color: color["--text-2"] },
  out: { color: color["--text-5"] },
  today: { backgroundColor: color["--text-1"], color: color["--bg-panel"] },
  items: { display: "flex", flexDirection: "column", gap: space["--space-2"], minWidth: 0 },
  faint: { opacity: 0.5 },
  item: {
    position: "relative", display: "flex", alignItems: "center", gap: space["--space-4"], boxSizing: "border-box", minWidth: 0, height: { default: 18, [tiny]: 4 }, paddingLeft: { default: space["--space-8"], [tiny]: 0 }, paddingRight: { default: space["--space-4"], [tiny]: 0 },
    borderWidth: 0, borderStyle: "solid", borderColor: color["--text-5"], borderRadius: radius["--radius-mark"], lineHeight: "16px", overflow: "hidden",
  },
  planned: { borderWidth: 1 },
  edge: { position: "absolute", top: { default: 3, [tiny]: 0 }, bottom: { default: 3, [tiny]: 0 }, left: 0, width: { default: 3, [tiny]: "100%" }, borderRadius: radius["--radius-pill"] },
  name: { flex: "1 1 0%", minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", color: color["--text-2"], visibility: { default: "visible", [tiny]: "hidden" } },
  note: { flex: "none", display: { default: "inline", [narrow]: "none" } },
  more: { paddingLeft: { default: space["--space-8"], [tiny]: 0 }, lineHeight: "18px", whiteSpace: "nowrap", overflow: "hidden" },
});

const dyn = stylex.create({ turn: (v: string) => ({ "--grid-turn": v }) });
