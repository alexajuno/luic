import * as stylex from "@stylexjs/stylex";
import { cloneElement, type ReactNode } from "react";
import { color } from "./tokens.stylex";

const glyph = (path: ReactNode) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{path}</svg>
);

export const CARET = <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor" aria-hidden="true"><path d="M3 1.5l4 3.5-4 3.5z" /></svg>;
export const CHEVRON = (
  <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 4l4 4-4 4" /></svg>
);
export const TRIANGLE = (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" stroke="currentColor" strokeWidth="1" strokeLinejoin="round" aria-hidden="true"><path d="M6.5 5.75v4.5L10.25 8z" /></svg>
);

export const GLYPH = {
  archive: glyph(<><rect x="2" y="3" width="12" height="3" rx="1" /><path d="M3 6v6.5c0 .28.22.5.5.5h9c.28 0 .5-.22.5-.5V6M6.5 8.75h3" /></>),
  badge: glyph(<><path d="M8 1.75l1.7 1.3 2.1-.1.6 2 1.75 1.2-.75 1.95.75 1.95-1.75 1.2-.6 2-2.1-.1L8 14.45l-1.7-1.3-2.1.1-.6-2-1.75-1.2.75-1.95-.75-1.95 1.75-1.2.6-2 2.1.1z" /><path d="M5.75 8.1l1.6 1.6 2.9-3.2" /></>),
  bell: glyph(<path d="M3.25 11.25c.8-.9 1.25-1.9 1.25-3.25V6.25a3.5 3.5 0 0 1 7 0V8c0 1.35.45 2.35 1.25 3.25zM6.5 13.5c.4.35.9.5 1.5.5s1.1-.15 1.5-.5" />),
  bellOff: glyph(<path d="M4.5 5.75V8c0 1.35-.45 2.35-1.25 3.25h8M6 3.4a3.5 3.5 0 0 1 5.5 2.85V8c0 .6.1 1.15.27 1.65M6.5 13.5c.4.35.9.5 1.5.5s1.1-.15 1.5-.5M2.25 2.25l11.5 11.5" />),
  blocks: glyph(<><rect x="1.75" y="4.25" width="4.5" height="4.5" rx="1" /><rect x="1.75" y="9.75" width="4.5" height="4.5" rx="1" /><rect x="7.25" y="9.75" width="4.5" height="4.5" rx="1" /><rect x="9.75" y="1.75" width="4.5" height="4.5" rx="1" /></>),
  branch: glyph(<><circle cx="4.25" cy="3.5" r="1.75" /><circle cx="4.25" cy="12.5" r="1.75" /><circle cx="11.75" cy="5" r="1.75" /><path d="M4.25 5.25v5.5M11.75 6.75c0 2.4-1.6 3-3.75 3.25-1.9.2-3.2.5-3.6 1" /></>),
  calendar: glyph(<><rect x="2.25" y="2.75" width="11.5" height="11" rx="2" /><path d="M2.5 6.25h11M5.5 1.5v2.25M10.5 1.5v2.25" /></>),
  changes: glyph(<path d="M9 1.75H4.75a1.25 1.25 0 0 0-1.25 1.25v10c0 .69.56 1.25 1.25 1.25h6.5c.69 0 1.25-.56 1.25-1.25V5.25zM9 1.75v3.5h3.5M8 5.25v3M6.5 6.75h3M6.5 10.75h3" />),
  chat: glyph(<path d="M8 2.5c3.3 0 5.75 2.1 5.75 5s-2.45 5-5.75 5c-.7 0-1.37-.1-2-.27L3 13.75l.75-2.6C2.8 10.25 2.25 9 2.25 7.5c0-2.9 2.45-5 5.75-5z" />),
  chart: glyph(<path d="M3.5 13.25v-4M8 13.25V2.75M12.5 13.25v-7" strokeWidth="1.6" />),
  check: glyph(<path d="M3.75 7.75L7 11.25l5.25-6.5" strokeWidth="1.5" />),
  chevron: CHEVRON,
  circle: glyph(<circle cx="8" cy="8" r="5.75" />),
  clock: glyph(<><circle cx="8" cy="8" r="5.75" /><path d="M8 5v3.25l2 1.25" /></>),
  close: glyph(<path d="M4.5 4.5l7 7M11.5 4.5l-7 7" />),
  commit: glyph(<><circle cx="8" cy="8" r="2.5" /><path d="M1.5 8h4M10.5 8h4" /></>),
  copy: glyph(<><rect x="5.75" y="5.75" width="8" height="8" rx="1.75" /><path d="M10.25 5.75V4A1.75 1.75 0 0 0 8.5 2.25H4A1.75 1.75 0 0 0 2.25 4v4.5c0 .97.78 1.75 1.75 1.75h1.75" /></>),
  dark: glyph(<path d="M13 9.6A5.5 5.5 0 0 1 6.4 3a5.5 5.5 0 1 0 6.6 6.6z" />),
  diagram: glyph(<><rect x="1.75" y="2.25" width="5" height="4" rx="1" /><rect x="9.25" y="9.75" width="5" height="4" rx="1" /><path d="M4.25 6.25v5.5h5" /></>),
  down: glyph(<path d="M4 6l4 4 4-4" />),
  file: glyph(<path d="M9 1.75H4.75a1.25 1.25 0 0 0-1.25 1.25v10c0 .69.56 1.25 1.25 1.25h6.5c.69 0 1.25-.56 1.25-1.25V5.25zM9 1.75v3.5h3.5" />),
  files: glyph(<path d="M2.5 3.5h11M5 8h8.5M7.5 12.5h6" />),
  filter: glyph(<path d="M2 4.25h12M4.5 8h7M6.75 11.75h2.5" strokeWidth="1.5" />),
  flag: glyph(<path d="M4 14.25V2.25h8L10 5.5l2 3.25H4" />),
  folder: glyph(<path d="M2 4.5c0-.83.67-1.5 1.5-1.5h3l1.5 1.5h4.5c.83 0 1.5.67 1.5 1.5v5.5c0 .83-.67 1.5-1.5 1.5h-9C2.67 13 2 12.33 2 11.5v-7z" />),
  home: glyph(<path d="M2.5 7.25 8 2.5l5.5 4.75V13a.75.75 0 0 1-.75.75H10V10H6v3.75H3.25A.75.75 0 0 1 2.5 13z" />),
  hourglass: glyph(<path d="M4 2.25h8M4 13.75h8M5 2.25V4c0 2 3 2.6 3 4s-3 2-3 4v1.75M11 2.25V4c0 2-3 2.6-3 4s3 2 3 4v1.75" />),
  id: glyph(<><rect x="1.75" y="3.5" width="12.5" height="9" rx="1.75" /><path d="M4.75 6.25v3.5M7.25 6.25v3.5H8a1.75 1.75 0 0 0 0-3.5z" /></>),
  inbox: glyph(<path d="M2.25 9.25h3l1 2h3.5l1-2h3M2.25 9.25l1.6-5.4a1.5 1.5 0 0 1 1.45-1.1h5.4a1.5 1.5 0 0 1 1.45 1.1l1.6 5.4v2.5a1.5 1.5 0 0 1-1.5 1.5h-8.5a1.5 1.5 0 0 1-1.5-1.5z" />),
  issues: glyph(<><rect x="5" y="5" width="8.75" height="8.75" rx="2" /><path d="M2.25 10.25v-5a3 3 0 0 1 3-3h5" /></>),
  keys: glyph(<><rect x="1.75" y="3.75" width="12.5" height="8.5" rx="1.5" /><path d="M4.5 6.5h.01M7 6.5h.01M9.5 6.5h.01M12 6.5h.01M5 9.5h6" /></>),
  left: glyph(<path d="M10 4l-4 4 4 4" />),
  light: glyph(<><circle cx="8" cy="8" r="2.75" /><path d="M8 1.75v1.5M8 12.75v1.5M1.75 8h1.5M12.75 8h1.5M3.6 3.6l1.05 1.05M11.35 11.35l1.05 1.05M3.6 12.4l1.05-1.05M11.35 4.65l1.05-1.05" /></>),
  link: glyph(<path d="M6.75 9.25a2.75 2.75 0 0 0 3.9 0l2.3-2.3a2.75 2.75 0 0 0-3.9-3.9l-.8.8M9.25 6.75a2.75 2.75 0 0 0-3.9 0l-2.3 2.3a2.75 2.75 0 0 0 3.9 3.9l.8-.8" />),
  messages: glyph(<><path d="M6 4h7.5M6 8h7.5M6 12h7.5" /><path d="M2.75 4h.01M2.75 8h.01M2.75 12h.01" strokeWidth="1.8" /></>),
  mic: glyph(<><rect x="5.75" y="1.75" width="4.5" height="7.5" rx="2.25" /><path d="M3.25 7.5a4.75 4.75 0 0 0 9.5 0M8 12.25v2" /></>),
  more: glyph(<path d="M3.5 8h.01M8 8h.01M12.5 8h.01" strokeWidth="2.5" />),
  none: glyph(<><circle cx="8" cy="8" r="5.5" /><path d="M4.2 11.8l7.6-7.6" /></>),
  openAll: glyph(<path d="M4 8h8M8 5.5V1.75M6 3.75l2-2 2 2M8 10.5v3.75M6 12.25l2 2 2-2" />),
  openDown: glyph(<path d="M4 3h8M8 5.5v7M5.5 10 8 12.5 10.5 10" />),
  openUp: glyph(<path d="M4 13h8M8 10.5v-7M5.5 6 8 3.5 10.5 6" />),
  panel: glyph(<><rect x="1.75" y="2.75" width="12.5" height="10.5" rx="2" /><path d="M10 3v10" /></>),
  parent: glyph(<path d="M4.5 2.5v6a2 2 0 0 0 2 2h6M10 8l2.5 2.5L10 13" />),
  pencil: glyph(<path d="M10.5 2.75l2.75 2.75L6 12.75H3.25V10zM9 4.25L11.75 7" />),
  pin: glyph(<path d="M9.75 2.25l4 4-1.6.55-2.65 2.65.45 3.05-1.1 1.1L2.4 7.15l1.1-1.1 3.05.45L9.2 3.85zM5.35 10.65 2.25 13.75" />),
  plus: <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8.75 4a.75.75 0 0 0-1.5 0v3.25H4a.75.75 0 0 0 0 1.5h3.25V12a.75.75 0 0 0 1.5 0V8.75H12a.75.75 0 0 0 0-1.5H8.75z" /></svg>,
  remove: cloneElement(glyph(<path d="M4.5 4.5l7 7M11.5 4.5l-7 7" />), { width: 12, height: 12 }),
  receipt: glyph(<><path d="M3.75 2.25h8.5v11.5l-1.7-1.1-1.4 1.1L8 12.65l-1.15 1.1-1.4-1.1-1.7 1.1z" /><path d="M6 5.75h4M6 8.5h4" /></>),
  right: glyph(<path d="M6 4l4 4-4 4" />),
  search: glyph(<><circle cx="7" cy="7" r="4.25" /><path d="M10.25 10.25l3.25 3.25" /></>),
  selectCaret: <svg width="9" height="5" viewBox="0 0 9 5" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M1.25 0.9l3.25 3.2 3.25-3.2" /></svg>,
  send: glyph(<path d="M8 13V3.25M3.75 7.25L8 3l4.25 4.25" strokeWidth="1.5" />),
  server: glyph(<><rect x="2.25" y="2.25" width="11.5" height="4.75" rx="1.25" /><rect x="2.25" y="9" width="11.5" height="4.75" rx="1.25" /><path d="M4.75 4.625h.01M4.75 11.375h.01" /></>),
  sliders: glyph(<path d="M2.5 4.5h3M9.5 4.5h4M2.5 11.5h6M12.5 11.5h1M7.5 3v3M10.5 10v3" />),
  star: glyph(<path d="M8 2.1l1.8 3.65 4 .58-2.9 2.83.69 4L8 11.27l-3.59 1.89.69-4-2.9-2.83 4-.58z" />),
  start: glyph(<path d="M13.75 7V4.75a2 2 0 0 0-2-2h-7.5a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2H6.5M2.5 6.25h11M5.5 1.5v2.25M10.5 1.5v2.25M9.75 9l4 2.5-4 2.5z" />),
  stop: glyph(<rect x="4.25" y="4.25" width="7.5" height="7.5" rx="1.5" fill="currentColor" />),
  system: glyph(<><rect x="2" y="3" width="12" height="8.5" rx="1.5" /><path d="M6 14h4M8 11.5V14" /></>),
  tag: glyph(<><path d="M2.5 3.5a1 1 0 0 1 1-1h4.1c.27 0 .52.1.7.3l5 5a1 1 0 0 1 0 1.4l-4.1 4.1a1 1 0 0 1-1.4 0l-5-5a1 1 0 0 1-.3-.7z" /><path d="M5.5 5.5h.01" strokeWidth="1.8" /></>),
  target: glyph(<><path d="M13.75 6.5V4.75a2 2 0 0 0-2-2h-7.5a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2H6M2.5 6.25h11M5.5 1.5v2.25M10.5 1.5v2.25" /><circle cx="11.25" cy="11.5" r="2.75" /><path d="M11.25 11.5h.01" strokeWidth="1.8" /></>),
  tick: glyph(<path d="M3.75 7.75L7 11.25l5.25-6.5" strokeWidth="1.5" />),
  trash: glyph(<path d="M3 4.5h10M6.5 4.5V3h3v1.5M4.5 4.5l.6 8.5h5.8l.6-8.5" />),
  triangle: TRIANGLE,
  up: glyph(<path d="M4 10l4-4 4 4" />),
  wallet: glyph(<><path d="M3.5 4.25h8.25c.97 0 1.75.78 1.75 1.75v5.75c0 .97-.78 1.75-1.75 1.75H4c-.97 0-1.75-.78-1.75-1.75V3.75c0-.7.56-1.25 1.25-1.25h7.25" /><path d="M10.75 8.9h.01" strokeWidth="2" /></>),
  wholeFile: glyph(<path d="M9 1.75H4.75a1.25 1.25 0 0 0-1.25 1.25v10c0 .69.56 1.25 1.25 1.25h6.5c.69 0 1.25-.56 1.25-1.25V5.25zM9 1.75v3.5h3.5M5.75 7.75h4.5M5.75 10h4.5M5.75 12.25h2.5" />),
};

export type Icons = typeof GLYPH;

export function setIcons(own: Partial<Icons>) {
  Object.assign(GLYPH, own);
}

export type State = "backlog" | "todo" | "running" | "landing" | "waiting" | "done" | "dropped";
export const STATES: State[] = ["backlog", "todo", "running", "landing", "waiting", "done", "dropped"];
const FILL: Partial<Record<State, number>> = { running: 0.5, landing: 0.9 };

export function StateIcon({ state, size: px = 14, xstyle }: { state: State; size?: number; xstyle?: stylex.StyleXStyles }) {
  const fill = FILL[state];
  return (
    <svg width={px} height={px} viewBox="0 0 14 14" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...stylex.props(states[state], xstyle)}>
      {state === "done" || state === "dropped" ? <circle cx="7" cy="7" r="6.25" fill="currentColor" />
        : <circle cx="7" cy="7" r="6" stroke="currentColor" strokeLinecap="butt" {...(state === "backlog" && { strokeDasharray: "1.4 1.74", strokeDashoffset: "0.65" })} />}
      {state === "done" && <path d="M4.4 7.1l1.8 1.8 3.4-3.6" {...stylex.props(states.tick)} />}
      {state === "dropped" && <path d="M5 5l4 4M9 5l-4 4" {...stylex.props(states.cross)} />}
      {state === "waiting" && <path d="M5.6 4.9v4.2M8.4 4.9v4.2" stroke="currentColor" />}
      {fill && <circle cx="7" cy="7" r="2" stroke="currentColor" strokeWidth="4" strokeLinecap="butt" strokeDasharray={`${(12.566 * fill).toFixed(3)} 12.566`} transform="rotate(-90 7 7)" />}
    </svg>
  );
}

export type Priority = "urgent" | "high" | "medium" | "low" | "none";
export const PRIORITIES: Priority[] = ["urgent", "high", "medium", "low", "none"];
const LIT: Partial<Record<Priority, number>> = { high: 3, medium: 2, low: 1 };

export function PrioIcon({ level }: { level: Priority }) {
  const lit = LIT[level];
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" {...stylex.props(level === "urgent" ? states.urgent : level === "none" ? states.unset : states.prio)}>
      {level === "urgent" && <path fillRule="evenodd" d="M3.5 1.25h9A2.25 2.25 0 0 1 14.75 3.5v9a2.25 2.25 0 0 1-2.25 2.25h-9A2.25 2.25 0 0 1 1.25 12.5v-9A2.25 2.25 0 0 1 3.5 1.25zM7 4l.3 5h1.4L9 4zM8 10a1 1 0 1 0 0 2 1 1 0 0 0 0-2z" />}
      {level === "none" && [1.5, 6.5, 11.5].map((x) => <rect key={x} x={x} y="7.25" width="3" height="1.5" rx="0.5" />)}
      {lit && [1.5, 6.5, 11.5].map((x, i) => <rect key={x} x={x} y={8 - i * 3} width="3" height={6 + i * 3} rx="1" fillOpacity={i < lit ? 1 : 0.4} />)}
    </svg>
  );
}

export type PullState = "open" | "draft" | "merged" | "closed";
export const PULL_STATES: PullState[] = ["open", "draft", "merged", "closed"];
const PULL: Record<PullState, ReactNode> = {
  open: <><circle cx="3.5" cy="12.5" r="1.75" /><circle cx="12.5" cy="12.5" r="1.75" /><path d="M3.5 5.25v5.5M12.5 10.75V6a2.25 2.25 0 0 0-2.25-2.25H8M9.75 1.75l-2 2 2 2" /></>,
  draft: <><circle cx="3.5" cy="12.5" r="1.75" /><circle cx="12.5" cy="12.5" r="1.75" /><path d="M3.5 5.25v5.5M12.5 4h.01M12.5 7.75h.01" /></>,
  merged: <><circle cx="3.5" cy="12.5" r="1.75" /><circle cx="12.5" cy="8.5" r="1.75" /><path d="M3.5 5.25v5.5M3.5 5.25c0 2.2 1.4 3.25 3.5 3.25h3.75" /></>,
  closed: <><circle cx="3.5" cy="12.5" r="1.75" /><circle cx="12.5" cy="12.5" r="1.75" /><path d="M3.5 5.25v5.5M12.5 10.75V8.5M10.5 3l4 4M14.5 3l-4 4" /></>,
};

export function PullIcon({ state }: { state: PullState }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...stylex.props(pulls[state])}>
      <circle cx="3.5" cy="3.5" r="1.75" />{PULL[state]}
    </svg>
  );
}

const states = stylex.create({
  backlog: { color: color["--state-backlog"] },
  todo: { color: color["--state-backlog"] },
  running: { color: color["--state-running"] },
  landing: { color: color["--state-landing"] },
  waiting: { color: color["--state-waiting"] },
  done: { color: color["--state-done"] },
  dropped: { color: color["--state-dropped"] },
  tick: { stroke: color["--state-mark"] },
  cross: { stroke: color["--state-cross"] },
  urgent: { color: color["--urgent"] },
  prio: { color: color["--prio"] },
  unset: { color: color["--text-3"] },
});

const pulls = stylex.create({
  open: { color: color["--success"] },
  draft: { color: color["--text-4"] },
  merged: { color: color["--state-waiting"] },
  closed: { color: color["--danger"] },
});
