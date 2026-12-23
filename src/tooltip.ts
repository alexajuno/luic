import * as stylex from "@stylexjs/stylex";
import { cls } from "./sx";
import { color, motion, radius, shadow, type } from "./tokens.stylex";

type Side = "below" | "above" | "right" | "start";

const SHOW_AFTER = 450, WARM_FOR = 300;
let tip: HTMLDivElement | null = null;
let tipFor: Element | null = null, timer = 0, hidden = 0, out = false;

const make = <K extends keyof HTMLElementTagNameMap>(tag: K, className: string, text = "") => Object.assign(document.createElement(tag), { className, textContent: text });

const look = (raised: boolean, side: Side, going: boolean) =>
  stylex.props(t.tip, raised && t.raised, side === "above" && t.above, side === "right" && t.right, side === "start" && t.start, going && t.out).className ?? "";

function textOf(el: HTMLElement): string | undefined {
  if (el.hasAttribute("title")) {
    el.dataset.tip = el.title;
    if (!el.hasAttribute("aria-label") && !el.textContent?.trim()) el.setAttribute("aria-label", el.title.split(/\s{2,}/)[0]);
    el.removeAttribute("title");
  }
  if (el.dataset.tip) return el.dataset.tip;
  const cut = el.matches("[data-tip-cut]") ? el : el.querySelector<HTMLElement>("[data-tip-cut]");
  return cut && cut.scrollWidth > cut.clientWidth ? cut.textContent ?? undefined : undefined;
}

function caps(keys: string, top: boolean) {
  const words = keys.split(" "), joined = words.some((key) => key === "then" || key === "or");
  const box = make("span", cls(t.caps, top && t.capsTop, joined && t.capsThen));
  for (const key of words) box.append(key === "then" || key === "or" ? make("span", cls(t.then), key) : make("kbd", cls(t.kbd), key));
  return box;
}

function fill(into: HTMLElement, text: string) {
  const lines = text.split("\n").map((line) => line.split(/\s{2,}/));
  if (lines.every((line) => line.length === 3 && !line[0])) {
    const led = make("div", cls(t.led));
    for (const [, keys, words] of lines) {
      const row = make("div", "");
      row.append(caps(keys, false), ` ${words}`);
      led.append(row);
    }
    into.replaceChildren(led);
    return;
  }
  if (lines.length === 1) {
    const [label, keys] = lines[0];
    into.replaceChildren(label, ...(keys ? [caps(keys, true)] : []));
    return;
  }
  const rows = make("div", cls(t.rows));
  for (const [label, keys] of lines) rows.append(make("span", "", label), keys ? caps(keys, false) : make("span", ""));
  into.replaceChildren(rows);
}

export function tipSample(title: string, raised = false): HTMLElement {
  const box = make("div", stylex.props(t.tip, raised && t.raised, t.still).className ?? "");
  fill(box, title);
  return box;
}

export function showTip(el: HTMLElement) {
  const text = textOf(el);
  if (!el.isConnected || !text) return;
  tip?.remove();
  const asked = el.closest<HTMLElement>("[data-tip-side]")?.dataset.tipSide, raised = !!el.closest("[data-tip-raised]");
  const side: Side = asked === "right" || asked === "start" ? asked : "below";
  const box = tip = make("div", look(raised, side, false));
  box.setAttribute("role", "tooltip");
  fill(box, text);
  out = false;
  Object.assign(box.style, { left: "0", top: "0" });
  document.body.append(box);
  const at = side === "start" ? el.getClientRects()[0] : el.getBoundingClientRect();
  const within = (v: number, room: number) => `${Math.max(8, Math.min(v, room - 8))}px`;
  if (side === "right") {
    box.style.top = within((at.top + at.bottom - box.offsetHeight) / 2, innerHeight - box.offsetHeight);
    box.style.left = `${at.right + 8}px`;
    return;
  }
  const gap = Number(el.dataset.tipGap ?? (side === "start" ? 5 : 8)), fits = at.bottom + gap + box.offsetHeight <= innerHeight - 8;
  if (!fits && side === "below") box.className = look(raised, "above", false);
  box.style.top = `${fits ? at.bottom + gap : Math.max(8, at.top - gap - box.offsetHeight)}px`;
  box.style.left = within(side === "start" ? at.left : at.left + (at.width - box.offsetWidth) / 2, innerWidth - box.offsetWidth);
}

export function hideTip(fade = true) {
  clearTimeout(timer);
  const box = tip;
  if (!box?.isConnected || out) return;
  hidden = Date.now();
  if (!fade) { box.remove(); return; }
  out = true;
  box.classList.add(...cls(t.out).split(" "));
  setTimeout(() => box.remove(), 200);
}

export const tipShownFor = () => tipFor;

export function installTooltips(): () => void {
  const over = (e: Event) => {
    const el = (e.target as Element).closest?.<HTMLElement>("[title], [data-tip], [data-tip-side]") ?? null;
    if (el === tipFor) return;
    tipFor = el;
    const warm = (tip?.isConnected && !out) || Date.now() - hidden < WARM_FOR;
    hideTip();
    if (el && textOf(el)) timer = window.setTimeout(() => showTip(el), warm ? 0 : SHOW_AFTER);
  };
  const hide = () => hideTip(false);
  const off = ["mousedown", "keydown", "scroll"];
  document.addEventListener("mouseover", over);
  for (const name of off) document.addEventListener(name, hide, true);
  return () => {
    hide();
    document.removeEventListener("mouseover", over);
    for (const name of off) document.removeEventListener(name, hide, true);
  };
}

const enter = stylex.keyframes({ from: { opacity: 0, transform: "scale(0.98)" } });

const t = stylex.create({
  tip: {
    position: "fixed", zIndex: 50, display: "flex", alignItems: "center", gap: 8, maxWidth: 520, boxSizing: "border-box",
    paddingBlock: 5, paddingInline: 8, borderRadius: radius["--radius-field"], backgroundColor: color["--bg-tip"],
    borderWidth: "0.5px", borderStyle: "solid", borderColor: color["--border-tip"], boxShadow: shadow["--shadow-panel"],
    fontFamily: type["--font"], fontSize: type["--font-size-xs"], fontWeight: type["--weight-regular"], lineHeight: "18px",
    color: color["--text-tip"], pointerEvents: "none",
    transformOrigin: "50% 0", animationName: enter, animationDuration: "0.07s", animationTimingFunction: "ease-out",
  },
  raised: {
    "--bg-tip": color["--bg-tip-raised"], "--border-tip": color["--border-tip-raised"], "--text-tip": color["--text-tip-raised"],
    "--border-tip-key": color["--border-tip-key-raised"], "--text-tip-key": color["--text-tip-key-raised"],
  },
  still: { position: "relative", zIndex: "auto", animationName: "none" },
  above: { transformOrigin: "50% 100%" },
  right: { transformOrigin: "0 50%" },
  start: { color: color["--text-1"], transformOrigin: "0 0" },
  out: { opacity: 0, transform: "scale(0.98)", transitionProperty: "opacity, transform", transitionDuration: motion["--duration-move"] },
  caps: { display: "inline-flex", gap: 3, whiteSpace: "nowrap" },
  capsTop: { marginTop: -1 },
  capsThen: { alignItems: "center" },
  kbd: {
    display: "inline-block", boxSizing: "border-box", minWidth: 18, padding: 2,
    borderWidth: "0.5px", borderStyle: "solid", borderColor: color["--border-tip-key"], borderRadius: radius["--radius-mark"],
    fontFamily: type["--font"], fontSize: type["--font-size-xs"], fontWeight: 400, lineHeight: 1.1,
    color: color["--text-tip-key"], textAlign: "center",
  },
  then: { fontSize: 10, color: color["--text-tip-key"] },
  led: { display: "flex", flexDirection: "column", gap: 6, whiteSpace: "nowrap" },
  rows: { display: "grid", gridTemplateColumns: "auto auto", rowGap: 6, columnGap: 12, alignItems: "center", fontWeight: 400, whiteSpace: "nowrap" },
});
