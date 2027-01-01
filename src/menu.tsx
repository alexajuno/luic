import * as stylex from "@stylexjs/stylex";
import {
  cloneElement, createContext, useContext, useEffect, useLayoutEffect, useRef, useState,
  type ButtonHTMLAttributes, type HTMLAttributes, type LiHTMLAttributes, type ReactNode, type Ref, type RefObject,
} from "react";
import { createPortal } from "react-dom";
import { floor } from "./floor";
import { GLYPH } from "./icons";
import { Kbd } from "./Kbd";
import { keyOf } from "./keys";
import { media } from "./media.stylex";
import { sx } from "./sx";
import { createStore, useStore } from "./store";
import { color, motion, radius, shadow, space, type } from "./tokens.stylex";

export interface MenuItem {
  label: string;
  icon?: ReactNode;
  hint?: string | number;
  num?: number;
  key?: string;
  current?: boolean;
  more?: boolean;
  group?: number;
  heading?: string;
  sub?: string;
  marks?: [number, number][];
  subMarks?: [number, number][];
  checked?: boolean;
  toggle?: () => unknown;
  run?: () => unknown;
  keys?: string[];
}

function marked(text: string, marks?: [number, number][]): ReactNode {
  if (!marks?.length) return text;
  const out: ReactNode[] = [];
  let at = 0;
  marks.forEach(([start, end], i) => {
    if (start < at) return;
    out.push(text.slice(at, start), <mark key={i} {...stylex.props(s.mark)}>{text.slice(start, end)}</mark>);
    at = end;
  });
  out.push(text.slice(at));
  return out;
}

export interface MenuOptions {
  anchor?: Element | null;
  x?: number;
  y?: number;
  end?: boolean;
  beside?: boolean;
  filter?: "keys" | "input";
  placeholder?: string;
  query?: string;
  kbd?: string;
  width?: number;
  maxHeight?: number;
  xstyle?: stylex.StyleXStyles;
  listXstyle?: stylex.StyleXStyles;
  hook?: string;
  empty?: string;
  items: (query: string) => MenuItem[] | Promise<MenuItem[]>;
  onEnter?: (typed: string) => void;
  onTab?: (item: MenuItem | undefined, setQuery: (text: string) => void, shown: MenuItem[], query: string) => void;
  onActive?: (item: MenuItem) => void;
  onClose?: () => void;
  render?: () => ReactNode;
  command?: boolean;
  icon?: ReactNode;
  foot?: string;
}

const menus = createStore<(MenuOptions & { id: number }) | null>(null);
let count = 0;
let justClosed: Element | null = null;
let openBox: HTMLElement | null = null;

export function openMenu(o: MenuOptions) {
  closeMenu();
  menus.set({ ...o, id: ++count });
}

export function closeMenu() {
  const was = menus.get();
  if (!was) return;
  menus.set(null);
  was.onClose?.();
}

export const menuOpen = () => menus.get() !== null;
export const closedByPress = () => justClosed;
export const toggled = (anchor: Element | null) => anchor !== null && anchor === justClosed;

type Keyboard = EventTarget & { boundingRect: DOMRect };
const keyboard = () => (navigator as Navigator & { virtualKeyboard?: Keyboard }).virtualKeyboard;

function place(box: HTMLElement, o: MenuOptions) {
  const w = box.offsetWidth, h = box.offsetHeight, bottom = innerHeight - (keyboard()?.boundingRect.height ?? 0);
  let x = o.x ?? 0, y = o.y ?? 0;
  if (o.anchor?.isConnected) {
    const r = o.anchor.getBoundingClientRect();
    x = o.end ? r.right - w : r.left;
    y = r.bottom + 4;
    if (y + h > bottom - 8) y = Math.max(8, r.top - 4 - h);
    const right = r.right + 8, left = r.left - 8 - w;
    if (o.beside && (right + w <= innerWidth - 8 || left >= 8)) {
      x = right + w <= innerWidth - 8 ? right : left;
      y = Math.max(8, Math.min(r.top, bottom - 8 - h));
    }
  } else if (y + h > bottom - 8) y = Math.max(8, bottom - 8 - h);
  box.style.left = `${Math.max(8, Math.min(x, innerWidth - w - 8))}px`;
  box.style.top = `${y}px`;
}

function usePlacedOnResize(el: RefObject<HTMLDivElement | null>, o: MenuOptions) {
  useEffect(() => {
    if (o.command) return;
    const again = () => { if (el.current) place(el.current, o); };
    addEventListener("resize", again);
    keyboard()?.addEventListener("geometrychange", again);
    return () => { removeEventListener("resize", again); keyboard()?.removeEventListener("geometrychange", again); };
  }, []);
}

const typing = (el: Element | null) => el?.closest?.("input, textarea, select, [contenteditable]");

function MenuView({ o, layer }: { o: MenuOptions; layer?: stylex.StyleXStyles }) {
  const el = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [query, setQueryState] = useState(o.query ?? "");
  const [shown, setShown] = useState<MenuItem[] | null>(null);
  const [at, setAt] = useState(0);
  const state = useRef({ query, shown: [] as MenuItem[], at, asked: 0, composing: false, escDown: false });
  state.current.query = query;
  state.current.shown = shown ?? [];
  state.current.at = at;

  async function load(text: string, first: boolean) {
    const mine = ++state.current.asked;
    const items = await o.items(text);
    if (mine !== state.current.asked || menus.get()?.items !== o.items) return;
    setShown(items);
    setAt(first ? Math.max(0, items.findIndex((item) => item.current)) : 0);
  }

  const setQuery = (text: string) => {
    setQueryState(text);
    load(text, false);
  };

  function pick(i: number) {
    const item = state.current.shown[i];
    if (!item?.run) return;
    closeMenu();
    item.run();
  }

  async function tick(i: number) {
    const item = state.current.shown[i], mine = ++state.current.asked;
    await item.toggle?.();
    if (mine !== state.current.asked || menus.get()?.items !== o.items) return;
    const items = await o.items(state.current.query);
    setShown(items);
    setAt((now) => Math.min(now, items.length - 1));
  }

  useEffect(() => {
    load(query, true);
    if (o.filter === "input") input.current?.focus();
    else {
      if (typing(document.activeElement)) (document.activeElement as HTMLElement).blur();
      el.current?.focus({ preventScroll: true });
    }
    function onKey(e: KeyboardEvent) {
      const s = state.current, k = keyOf(e);
      if (e.type === "keyup") {
        if (k === "Escape") {
          if (!s.escDown) closeMenu();
          s.escDown = false;
          e.stopImmediatePropagation();
        }
        return;
      }
      if (k === "Escape") s.escDown = true;
      if (o.filter === "input" && (e.isComposing || s.composing)) return;
      const plain = !e.ctrlKey && !e.metaKey && !e.altKey;
      let i: number, handled = true;
      if (k === "Escape") closeMenu();
      else if (k === "ArrowDown" || (e.ctrlKey && k === "n")) setAt(Math.max(0, Math.min(s.shown.length - 1, s.at + 1)));
      else if (k === "ArrowUp" || (e.ctrlKey && k === "p")) setAt(Math.max(0, Math.min(s.shown.length - 1, s.at - 1)));
      else if (k === "Enter") {
        if (s.shown[s.at]) pick(s.at);
        else if (o.onEnter) { const typed = s.query; closeMenu(); o.onEnter(typed); }
      }
      else if (k === "Tab") o.onTab?.(s.shown[s.at], setQuery, s.shown, s.query);
      else if (o.filter !== "input" && plain && /^\d$/.test(k) && !s.query && (i = s.shown.findIndex((item) => item.num === +k)) >= 0) pick(i);
      else if (!o.filter && plain && (i = s.shown.findIndex((item) => item.key === k.toLowerCase())) >= 0) pick(i);
      else if (o.filter === "keys" && k === "Backspace") setQuery(s.query.slice(0, -1));
      else if (o.filter === "keys" && plain && k.length === 1) setQuery(s.query + k);
      else handled = false;
      if (handled) e.preventDefault();
      if (handled || o.filter !== "input") e.stopImmediatePropagation();
    }
    addEventListener("keydown", onKey, true);
    addEventListener("keyup", onKey, true);
    return () => {
      removeEventListener("keydown", onKey, true);
      removeEventListener("keyup", onKey, true);
    };
  }, []);

  useEffect(() => {
    if (shown?.[at]) o.onActive?.(shown[at]);
  }, [shown, at]);

  useLayoutEffect(() => {
    if (el.current && !o.command) place(el.current, o);
  }, [shown]);
  usePlacedOnResize(el, o);
  useOpenBox(el);

  useLayoutEffect(() => {
    el.current?.querySelector(`li[data-i="${at}"]`)?.scrollIntoView({ block: "nearest" });
  }, [at]);

  const command = o.command;
  const head = o.filter && (
    <div {...stylex.props(s.head, command && s.commandHead)}>
      {o.icon && <span {...stylex.props(command && s.icon)}>{o.icon}</span>}
      {o.filter === "input" ? (
        <input ref={input} {...stylex.props(floor.field, s.filter, command && s.commandFilter)} type="text" aria-label={o.placeholder ?? "Filter"} placeholder={o.placeholder} autoComplete="off" value={query}
          onChange={(e) => setQuery(e.target.value)}
          onCompositionStart={() => { state.current.composing = true; }}
          onCompositionEnd={() => { state.current.composing = false; }} />
      ) : (
        <div {...stylex.props(s.filter, s.typed, query ? s.caretAfter : s.caretBefore, command && s.commandFilter, command && s.commandTyped)}
          data-placeholder={o.placeholder}>{query}</div>
      )}
      {o.kbd && !command && <Kbd>{o.kbd}</Kbd>}
    </div>
  );

  return (
    <MenuBox ref={el} command={command} hook={o.hook} tabIndex={-1} xstyle={[o.width !== undefined && dyn.width(o.width), o.xstyle, layer]}>
      {head}
      <MenuList
        xstyle={[o.maxHeight !== undefined && dyn.tall(o.maxHeight), o.listXstyle]}
        onMouseMove={(e) => {
          const li = (e.target as Element).closest("li[data-i]") as HTMLElement | null;
          if (li && +li.dataset.i! !== at) setAt(+li.dataset.i!);
        }}
        onMouseDown={(e) => {
          e.preventDefault();
          const li = (e.target as Element).closest("li[data-i]") as HTMLElement | null;
          if (!li || e.button !== 0) return;
          if ((e.target as Element).closest("[role=checkbox]")) tick(+li.dataset.i!);
          else pick(+li.dataset.i!);
        }}
      >
        {shown && <MenuItems items={shown} at={at} empty={o.empty} />}
      </MenuList>
      {o.foot && (
        <MenuFoot>
          <MenuFootButton onMouseDown={(e) => { e.preventDefault(); pick(state.current.at); }}>{o.foot}</MenuFootButton>
        </MenuFoot>
      )}
    </MenuBox>
  );
}

function PopView({ o, layer }: { o: MenuOptions; layer?: stylex.StyleXStyles }) {
  const el = useRef<HTMLDivElement>(null);
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (keyOf(e) !== "Escape" || e.isComposing) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      if (e.type === "keydown") closeMenu();
    }
    addEventListener("keydown", onKey, true);
    addEventListener("keyup", onKey, true);
    return () => {
      removeEventListener("keydown", onKey, true);
      removeEventListener("keyup", onKey, true);
    };
  }, []);
  useLayoutEffect(() => { if (el.current) place(el.current, o); });
  usePlacedOnResize(el, o);
  useOpenBox(el);
  return <MenuBox ref={el} hook={o.hook} tabIndex={-1} xstyle={[o.width !== undefined && dyn.width(o.width), o.xstyle, layer]}>{o.render!()}</MenuBox>;
}

function useOpenBox(el: RefObject<HTMLDivElement | null>) {
  useLayoutEffect(() => {
    const box = el.current;
    openBox = box;
    return () => { if (openBox === box) openBox = null; };
  }, []);
}

export function MenuHost({ xstyle }: { xstyle?: stylex.StyleXStyles }) {
  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      const open = menus.get(), outside = open && !openBox?.contains(e.target as Node);
      justClosed = outside ? open.anchor ?? null : null;
      if (outside) closeMenu();
    };
    document.addEventListener("mousedown", onDown, true);
    return () => document.removeEventListener("mousedown", onDown, true);
  }, []);
  const o = useStore(menus);
  if (!o) return null;
  return createPortal(o.render ? <PopView key={o.id} o={o} layer={xstyle} /> : <MenuView key={o.id} o={o} layer={xstyle} />, document.body);
}

const Look = createContext(false);

export type MenuBoxProps = Omit<HTMLAttributes<HTMLDivElement>, "style" | "className"> & { command?: boolean; hook?: string; xstyle?: stylex.StyleXStyles; ref?: Ref<HTMLDivElement> };

export function MenuBox({ command = false, hook, xstyle, children, ...rest }: MenuBoxProps) {
  return (
    <Look.Provider value={command}>
      <div data-ui="menu" {...rest} {...sx(hook, s.box, command && s.commandBox, xstyle)}>{children}</div>
    </Look.Provider>
  );
}

export type MenuListProps = Omit<HTMLAttributes<HTMLUListElement>, "style" | "className"> & { xstyle?: stylex.StyleXStyles; ref?: Ref<HTMLUListElement> };

export function MenuList({ xstyle, ...rest }: MenuListProps) {
  const command = useContext(Look);
  return <ul role="listbox" {...rest} {...stylex.props(s.list, command && s.commandList, xstyle)} />;
}

export type MenuRowProps = Omit<LiHTMLAttributes<HTMLLIElement>, "style" | "className"> & {
  on?: boolean;
  xstyle?: stylex.StyleXStyles;
  ref?: Ref<HTMLLIElement>;
  "data-i"?: number;
};

export function MenuRow({ on = false, xstyle, ...rest }: MenuRowProps) {
  const command = useContext(Look);
  return <li role="option" aria-selected={on} {...rest} {...stylex.props(s.row, on && s.on, command && s.commandRow, command && on && s.commandOn, xstyle)} />;
}

export function MenuItems({ items, at, empty }: { items: MenuItem[]; at: number; empty?: string }) {
  const command = useContext(Look);
  const rows: ReactNode[] = [];
  let group: number | undefined;
  items.forEach((item, i) => {
    const opens = !i || item.group !== group;
    if (opens && item.heading) rows.push(<MenuHeading key={`h${i}`}>{item.heading}</MenuHeading>);
    else if (opens && i) rows.push(<MenuDivider key={`d${i}`} />);
    group = item.group;
    rows.push(
      <MenuRow key={i} on={i === at} data-i={i} xstyle={!!item.sub && s.two}>
        {item.toggle && <MenuCheck on={i === at} checked={!!item.checked} />}
        {item.icon && (command ? item.icon : <span {...stylex.props(s.glyph)}>{item.icon}</span>)}
        <MenuName sub={item.sub && marked(item.sub, item.subMarks)}>{marked(item.label, item.marks)}</MenuName>
        {item.current && cloneElement(GLYPH.tick, stylex.props(s.tick))}
        {item.hint !== undefined && <span {...stylex.props(s.shortcut)}>{item.hint}</span>}
        {item.keys && <MenuKeys keys={item.keys} />}
        {item.more && cloneElement(GLYPH.chevron, stylex.props(s.chev))}
      </MenuRow>,
    );
  });
  if (!items.length) rows.push(<MenuEmpty key="empty">{empty ?? "No match"}</MenuEmpty>);
  return <>{rows}</>;
}

export function MenuHeading({ xstyle, children }: { xstyle?: stylex.StyleXStyles; children: ReactNode }) {
  const command = useContext(Look);
  return <li role="presentation" {...stylex.props(s.row, s.heading, command && s.commandRow, command && s.commandHeading, xstyle)}>{children}</li>;
}

export function MenuDivider() {
  const command = useContext(Look);
  return <li role="separator" {...stylex.props(s.row, s.divider, command && s.commandRow)} />;
}

export function MenuEmpty({ children }: { children: ReactNode }) {
  const command = useContext(Look);
  return <li {...stylex.props(s.row, s.empty, command && s.commandRow, command && s.commandEmpty)}>{children}</li>;
}

export function MenuName({ sub, xstyle, children, ...rest }: Omit<HTMLAttributes<HTMLSpanElement>, "style"> & { sub?: ReactNode; xstyle?: stylex.StyleXStyles }) {
  return <span {...rest} {...stylex.props(s.name, xstyle)}>{children}{sub && <small {...stylex.props(s.sub)}>{sub}</small>}</span>;
}

function MenuCheck({ on, checked }: { on: boolean; checked: boolean }) {
  return (
    <span {...stylex.props(s.check, (on || checked) && s.checkShown, checked && s.checked)} role="checkbox" aria-checked={checked}>
      {checked ? cloneElement(GLYPH.tick, stylex.props(s.checkTick)) : null}
    </span>
  );
}

export function MenuTick() {
  return cloneElement(GLYPH.tick, stylex.props(s.tick));
}

export function MenuCap({ children }: { children: ReactNode }) {
  return <Kbd xstyle={s.kbd}>{children}</Kbd>;
}

export function MenuKeys({ keys }: { keys: string[] }) {
  const command = useContext(Look);
  return <span {...stylex.props(s.keys)}>{keys.map((k, i) => <Kbd key={i} xstyle={command && s.kbd}>{k}</Kbd>)}</span>;
}

export function MenuFoot({ xstyle, children }: { xstyle?: stylex.StyleXStyles; children: ReactNode }) {
  return <div {...stylex.props(s.foot, xstyle)}>{children}</div>;
}

export function MenuFootButton({ keys = "↵", children, ...rest }: Omit<ButtonHTMLAttributes<HTMLButtonElement>, "style" | "className" | "type"> & { keys?: string }) {
  return <button type="button" data-ui="menu-foot-button" {...rest} {...stylex.props(floor.button, s.footButton)}>{keys && <Kbd xstyle={[s.kbd, s.footKbd]}>{keys}</Kbd>}{children}</button>;
}

const opens = stylex.keyframes({ from: { opacity: 0, scale: 0.97 } });
const caret = stylex.keyframes({ "50%": { opacity: 0 } });

const s = stylex.create({
  box: {
    transformOrigin: "50% 0", animationName: { default: opens, [media.still]: "none" }, animationDuration: "0.14s", animationTimingFunction: motion["--ease-glide"],
    position: "absolute",
    top: 0,
    left: 0,
    zIndex: 10,
    width: 264,
    paddingTop: 0,
    paddingInline: 0,
    paddingBottom: space["--space-4"],
    borderWidth: "0.5px",
    borderStyle: "solid",
    borderColor: color["--border-pop"],
    borderRadius: radius["--radius-field"],
    backgroundColor: color["--bg-pop"],
    boxShadow: shadow["--shadow-pop"],
    fontSize: type["--font-size-sm"],
    outline: { default: null, ":focus": "none" },
  },
  commandBox: {
    position: "fixed",
    left: "50%",
    top: "13vh",
    transform: "translateX(-50%)",
    zIndex: 30,
    boxSizing: "border-box",
    width: 720,
    maxWidth: "calc(100vw - 32px)",
    paddingBottom: 0,
    overflow: "hidden",
    borderColor: color["--border-tip"],
    borderRadius: 12,
    backgroundColor: color["--bg-tip"],
    boxShadow: shadow["--shadow-modal"],
    color: color["--text-tip"],
  },
  head: {
    display: "flex",
    alignItems: "center",
    gap: space["--space-8"],
    paddingBlock: 0,
    paddingInline: space["--space-12"],
    marginBottom: space["--space-4"],
    borderBottomWidth: "0.5px",
    borderBottomStyle: "solid",
    borderBottomColor: color["--border-pop"],
  },
  commandHead: {
    position: "relative",
    display: "block",
    paddingTop: space["--space-6"],
    paddingInline: space["--space-6"],
    paddingBottom: 0,
    marginBottom: 0,
    borderBottomWidth: 0,
    borderBottomStyle: "none",
    borderBottomColor: "currentcolor",
  },
  icon: {
    position: "absolute",
    left: 18,
    top: 18,
    display: "flex",
    color: color["--text-tip"],
    pointerEvents: "none",
  },
  filter: {
    height: 38,
    padding: 0,
    borderWidth: 0,
    backgroundColor: "transparent",
    fontSize: type["--font-size-sm"],
  },
  typed: {
    flexGrow: 1,
    flexShrink: 1,
    flexBasis: "0%",
    overflow: "hidden",
    lineHeight: "38px",
    whiteSpace: "nowrap",
    color: color["--text-1"],
  },
  caretBefore: {
    "::before": {
      content: '""',
      display: "inline-block",
      width: 1,
      height: 15,
      marginRight: 1,
      verticalAlign: "-3px",
      backgroundColor: color["--text-2"],
      animationName: caret,
      animationDuration: "1.1s",
      animationTimingFunction: "steps(1)",
      animationIterationCount: "infinite",
    },
    "::after": { content: "attr(data-placeholder)", color: color["--text-3"] },
  },
  caretAfter: {
    "::after": {
      content: '""',
      display: "inline-block",
      width: 1,
      height: 15,
      marginRight: 1,
      verticalAlign: "-3px",
      backgroundColor: color["--text-2"],
      animationName: caret,
      animationDuration: "1.1s",
      animationTimingFunction: "steps(1)",
      animationIterationCount: "infinite",
    },
  },
  commandFilter: {
    width: "100%",
    height: 40,
    paddingTop: 11,
    paddingRight: space["--space-12"],
    paddingBottom: 11,
    paddingLeft: 36,
    borderRadius: 12,
    fontFamily: type["--font"],
    fontSize: type["--font-size-sm"],
    fontWeight: 400,
    lineHeight: "normal",
    color: color["--text-tip"],
    "::placeholder": { color: color["--text-cmd-hint"] },
  },
  commandTyped: { boxSizing: "border-box" },
  list: {
    listStyle: "none",
    margin: 0,
    paddingTop: { default: 0, ":first-child": space["--space-4"] },
    paddingInline: space["--space-4"],
    paddingBottom: 0,
  },
  commandList: {
    boxSizing: "border-box",
    maxHeight: 369,
    overflow: "auto",
    paddingTop: space["--space-6"],
    paddingRight: 9,
    paddingBottom: 5,
    paddingLeft: space["--space-6"],
    scrollbarWidth: "thin",
    scrollbarColor: `${color["--scrollbar"]} transparent`,
  },
  row: {
    display: "flex",
    alignItems: "center",
    gap: space["--space-10"],
    height: { default: 32, [media.phone]: 48 },
    margin: 0,
    paddingBlock: 0,
    paddingInline: space["--space-8"],
    borderRadius: radius["--radius-control"],
    color: color["--text-1"],
    cursor: "pointer",
  },
  on: { backgroundColor: color["--bg-pop-on"] },
  heading: {
    height: 28,
    paddingTop: space["--space-4"],
    paddingInline: space["--space-8"],
    paddingBottom: 0,
    fontSize: type["--font-size-xs"],
    fontWeight: type["--weight-medium"],
    color: color["--text-3"],
    cursor: "default",
  },
  divider: {
    height: "0.5px",
    paddingBlock: 0,
    paddingInline: 0,
    marginBlock: space["--space-4"],
    marginInline: -4,
    borderRadius: 0,
    backgroundColor: color["--border-pop"],
    cursor: "default",
  },
  empty: { color: color["--text-3"], cursor: "default" },
  commandRow: {
    position: "relative",
    isolation: "isolate",
    gap: space["--space-8"],
    height: { default: 46, [media.phone]: 52 },
    paddingBlock: 0,
    paddingInline: space["--space-12"],
    borderRadius: 0,
    backgroundColor: "transparent",
    fontWeight: type["--weight-regular"],
    lineHeight: 1.2,
    color: color["--text-tip"],
  },
  commandOn: {
    color: color["--text-cmd-on"],
    "::before": {
      content: '""',
      position: "absolute",
      inset: "2px 0",
      zIndex: -1,
      borderRadius: radius["--radius-field"],
      backgroundColor: color["--bg-cmd-on"],
    },
  },
  commandHeading: {
    boxSizing: "border-box",
    height: 30,
    paddingTop: space["--space-8"],
    paddingBottom: space["--space-8"],
    paddingInline: space["--space-12"],
    fontFamily: type["--font"],
    fontSize: type["--font-size-xs"],
    fontWeight: type["--weight-medium"],
    lineHeight: "normal",
    color: color["--text-tip-key"],
  },
  commandEmpty: { color: color["--text-cmd-hint"] },
  name: {
    flexGrow: 1,
    flexShrink: 1,
    flexBasis: "0%",
    overflow: "hidden",
    whiteSpace: "nowrap",
    textOverflow: "ellipsis",
  },
  sub: {
    display: "block",
    overflow: "hidden",
    textOverflow: "ellipsis",
    fontSize: type["--font-size-xs"],
    lineHeight: "16px",
    color: color["--text-3"],
  },
  tick: { width: 16, color: color["--text-1"] },
  check: {
    flex: "none",
    display: "grid",
    placeItems: "center",
    boxSizing: "border-box",
    width: 14,
    height: 14,
    marginRight: -2,
    borderWidth: "0.5px",
    borderStyle: "solid",
    borderColor: color["--text-3"],
    borderRadius: 3,
    visibility: "hidden",
    cursor: "pointer",
  },
  checkShown: { visibility: "visible" },
  checked: { borderColor: color["--accent"], backgroundColor: color["--accent"], color: color["--on-accent"] },
  checkTick: { width: 10, height: 10, color: color["--on-accent"] },
  shortcut: { minWidth: 10, fontSize: type["--font-size-xs"], textAlign: "right", color: color["--text-3"] },
  chev: { color: color["--text-3"] },
  glyph: { display: "contents", color: color["--text-3"] },
  two: { height: 44 },
  mark: { fontWeight: type["--weight-semibold"], color: "inherit", backgroundColor: "transparent" },
  keys: { display: "flex", gap: 3 },
  kbd: {
    boxSizing: "border-box",
    minWidth: 20,
    height: 21,
    padding: space["--space-4"],
    borderWidth: "0.5px",
    borderStyle: "solid",
    borderColor: color["--border-tip-key"],
    borderRadius: 3,
    fontFamily: type["--font"],
    fontSize: 11,
    fontWeight: type["--weight-regular"],
    lineHeight: "12.1px",
    textAlign: "center",
    color: color["--text-tip-key"],
  },
  footKbd: {
    minWidth: 0,
    height: "auto",
    padding: space["--space-2"],
    borderRadius: radius["--radius-mark"],
    fontWeight: type["--weight-medium"],
  },
  foot: {
    display: "flex",
    alignItems: "center",
    boxSizing: "border-box",
    height: 35,
    paddingBlock: 0,
    paddingInline: space["--space-4"],
    borderTopWidth: "0.5px",
    borderTopStyle: "solid",
    borderTopColor: color["--border-tip"],
  },
  footButton: {
    gap: space["--space-6"],
    height: 24,
    paddingBlock: 0,
    paddingInline: space["--space-8"],
    backgroundColor: { default: "transparent", ":hover": color["--bg-cmd-on"] },
    color: color["--text-tip"],
  },
});

const dyn = stylex.create({
  width: (v: number) => ({ width: v }),
  tall: (v: number) => ({ maxHeight: v, overflow: "auto" }),
});
