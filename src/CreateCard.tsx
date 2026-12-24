import * as stylex from "@stylexjs/stylex";
import { type FormEvent, type InputHTMLAttributes, type KeyboardEvent, type MouseEvent, type ReactNode, type Ref, useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { floor } from "./floor";
import { GLYPH } from "./icons";
import { IconButton } from "./IconButton";
import { ease, media } from "./media.stylex";
import { menuOpen } from "./menu";
import { usePresence } from "./presence";
import { color, motion, radius, shadow, space, type } from "./tokens.stylex";

export type CreateTab<K extends string> = { key: K; name: string; icon: ReactNode; title?: string };
export type CreateCardProps<K extends string> = { open: boolean; label: string; tabs: CreateTab<K>[]; tab: K; onTab: (key: K) => void; onClose: () => void; children: ReactNode };

const LEAVES = 140;
const REACH = "input:not(:disabled), textarea:not(:disabled), button:not(:disabled):not([tabindex='-1'])";

export function CreateCard<K extends string>({ open, ...rest }: CreateCardProps<K>) {
  const shown = usePresence(open, LEAVES);
  return shown ? createPortal(<Card {...rest} leaving={!open} />, document.body) : null;
}

function Card<K extends string>({ label, tabs, tab, onTab, onClose, leaving, children }: Omit<CreateCardProps<K>, "open"> & { leaving: boolean }) {
  const box = useRef<HTMLDivElement>(null), row = useRef<HTMLDivElement>(null), [thumb, setThumb] = useState<{ left: number; width: number } | null>(null);
  useLayoutEffect(() => {
    const at = row.current?.querySelector<HTMLElement>("[aria-selected=true]");
    if (at) setThumb({ left: at.offsetLeft, width: at.offsetWidth });
  }, [tab, tabs]);
  useEffect(() => {
    if (leaving) return;
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key !== "Escape" || e.isComposing || menuOpen()) return;
      e.preventDefault();
      e.stopPropagation();
      onClose();
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [leaving, onClose]);
  const keepIn = (e: KeyboardEvent) => {
    if (e.key !== "Tab") return;
    const all = [...box.current!.querySelectorAll<HTMLElement>(REACH)], first = all[0], last = all.at(-1), at = document.activeElement;
    if (e.shiftKey ? at === first : at === last) { e.preventDefault(); (e.shiftKey ? last : first)?.focus(); }
  };
  const turn = (e: KeyboardEvent) => {
    const by = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!by) return;
    e.preventDefault();
    const next = tabs[(tabs.findIndex((t) => t.key === tab) + by + tabs.length) % tabs.length];
    onTab(next.key);
    row.current?.querySelector<HTMLElement>(`[data-tab="${next.key}"]`)?.focus();
  };
  return (
    <>
      <div onMouseDown={(e) => { e.preventDefault(); onClose(); }} {...stylex.props(s.shade, leaving && s.shadeLeaves)} />
      <div ref={box} data-ui="create-card" role="dialog" aria-modal={!leaving} aria-label={label} onKeyDown={keepIn} {...stylex.props(s.card, leaving && s.leaves)}>
        <div {...stylex.props(s.head)}>
          <div ref={row} role="tablist" onKeyDown={turn} {...stylex.props(s.tabs)}>
            {thumb && <span aria-hidden="true" {...stylex.props(s.thumb, dyn.at(thumb.left, thumb.width))} />}
            {tabs.map((t) => (
              <button key={t.key} type="button" role="tab" data-tab={t.key} aria-selected={t.key === tab} tabIndex={t.key === tab ? 0 : -1} title={t.title} onMouseDown={(e) => e.preventDefault()} onClick={() => onTab(t.key)} {...stylex.props(floor.button, s.tab, t.key === tab && s.tabOn)}>
                {t.icon}{t.name}
              </button>
            ))}
          </div>
          <IconButton round size="sm" label="Close" title="Close  Esc" icon={GLYPH.close} tabIndex={-1} onClick={onClose} />
        </div>
        {children}
      </div>
    </>
  );
}

export function CreateForm({ onSubmit, chips, foot, fault, children }: { onSubmit: () => void; chips?: ReactNode; foot?: ReactNode; fault?: string; children: ReactNode }) {
  const send = (e: FormEvent) => { e.preventDefault(); onSubmit(); };
  const onKeyDown = (e: KeyboardEvent) => { if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) { e.preventDefault(); onSubmit(); } };
  return (
    <form onSubmit={send} onKeyDown={onKeyDown} {...stylex.props(s.form)}>
      <div {...stylex.props(s.lines)}>{children}</div>
      {fault && <p role="alert" {...stylex.props(s.fault)}>{fault}</p>}
      <div {...stylex.props(s.foot)}><span {...stylex.props(s.chips)}>{chips}</span><span {...stylex.props(s.acts)}>{foot}</span></div>
    </form>
  );
}

type LineProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "className" | "style"> & { ref?: Ref<HTMLInputElement> };

export function CreateTitle(props: LineProps) {
  return <input type="text" autoComplete="off" spellCheck={false} {...props} {...stylex.props(s.line, s.title)} />;
}

export function CreateNote(props: LineProps) {
  return <input type="text" autoComplete="off" spellCheck={false} {...props} {...stylex.props(s.line, s.note)} />;
}

export type CreateChipProps = { icon?: ReactNode; dim?: boolean; title?: string; disabled?: boolean; onClick?: (e: MouseEvent<HTMLButtonElement>) => void; children?: ReactNode };

export function CreateChip({ icon, dim, title, disabled, onClick, children }: CreateChipProps) {
  const inside = <>{icon && <span {...stylex.props(s.icon)}>{icon}</span>}{children}</>;
  if (!onClick) return <span title={title} {...stylex.props(s.chip, dim && s.dim)}>{inside}</span>;
  return <button type="button" data-ui="create-chip" title={title} disabled={disabled} onClick={onClick} {...stylex.props(floor.button, s.chip, s.press, dim && s.dim)}>{inside}</button>;
}

export function CreateHint({ children }: { children: ReactNode }) {
  return <span {...stylex.props(s.dim)}>{children}</span>;
}

const springs = stylex.keyframes({ from: { opacity: 0, scale: 0.95 } });
const sinks = stylex.keyframes({ to: { opacity: 0, scale: 0.97 } });
const comes = stylex.keyframes({ from: { opacity: 0 } });
const goes = stylex.keyframes({ to: { opacity: 0 } });

const s = stylex.create({
  shade: {
    position: "fixed", inset: 0, zIndex: 9, backgroundColor: color["--overlay"], animationName: { default: comes, [media.still]: "none" }, animationDuration: "0.4s", animationTimingFunction: motion["--ease-slide"],
  },
  shadeLeaves: { pointerEvents: "none", animationName: { default: goes, [media.still]: "none" }, animationDuration: "0.14s", animationFillMode: "forwards" },
  card: {
    position: "fixed", top: { default: "13vh", [media.phone]: 8 }, left: 0, right: 0, zIndex: 9, boxSizing: "border-box", width: "calc(100vw - 16px)", maxWidth: 750, marginInline: "auto", padding: 1, borderRadius: 21, backgroundColor: color["--bg-panel"],
    boxShadow: `0 0 0 0.5px ${color["--border-3"]}, ${shadow["--shadow-modal"]}`, fontFamily: type["--font"], fontSize: type["--font-size-sm"], color: color["--text-2"],
    transformOrigin: "50% 30%", animationName: { default: springs, [media.still]: "none" }, animationDuration: "0.3s", animationTimingFunction: ease.spring,
  },
  leaves: { pointerEvents: "none", animationName: { default: sinks, [media.still]: "none" }, animationDuration: "0.14s", animationTimingFunction: "ease-in", animationFillMode: "forwards" },
  head: { display: "flex", alignItems: "center", justifyContent: "space-between", height: 44, paddingLeft: space["--space-10"], paddingRight: space["--space-12"] },
  tabs: { position: "relative", display: "flex", gap: 3, minWidth: 0 },
  thumb: {
    position: "absolute", insetBlock: 0, left: 0, borderRadius: radius["--radius-pill"], backgroundColor: color["--btn"], boxShadow: `0 0 0 1px ${color["--ring-btn"]}, ${shadow["--shadow-panel"]}`,
    transitionProperty: { default: "translate, width", [media.still]: "none" }, transitionDuration: motion["--duration-move"], transitionTimingFunction: motion["--ease-glide"],
  },
  tab: { position: "relative", height: 24, padding: `0 ${space["--space-8"]}`, borderWidth: 0, backgroundColor: { default: "transparent", ":hover": "transparent" }, color: { default: color["--text-3"], ":hover": color["--text-1"] } },
  tabOn: { color: color["--text-1"] },
  form: { margin: 0, padding: 5, paddingTop: 0 },
  lines: {
    display: "flex", flexDirection: "column", gap: space["--space-6"], minHeight: 100, boxSizing: "border-box", paddingTop: 14, paddingInline: 18, paddingBottom: space["--space-24"],
    borderTopLeftRadius: 15, borderTopRightRadius: 15, backgroundColor: color["--bg-card"],
  },
  line: { boxSizing: "border-box", width: "100%", margin: 0, padding: 0, borderWidth: 0, outlineStyle: "none", backgroundColor: "transparent", fontFamily: type["--font"], textOverflow: "ellipsis", color: color["--text-1"], "::placeholder": { color: color["--text-4"] } },
  title: { height: 28, fontSize: type["--font-size-xl"], fontWeight: type["--weight-semibold"], lineHeight: "28px" },
  note: { height: 24, fontSize: type["--font-size-lg"], fontWeight: type["--weight-regular"], lineHeight: "24px", color: color["--text-2"] },
  fault: { margin: 0, paddingInline: 18, paddingBottom: space["--space-10"], backgroundColor: color["--bg-card"], fontSize: type["--font-size-xs"], lineHeight: "16px", color: color["--danger"] },
  foot: {
    display: "flex", alignItems: "center", justifyContent: "space-between", gap: space["--space-12"], paddingInline: space["--space-12"], paddingBottom: space["--space-12"], borderBottomLeftRadius: 15, borderBottomRightRadius: 15, backgroundColor: color["--bg-card"],
  },
  chips: { display: "flex", flexWrap: "wrap", alignItems: "center", gap: space["--space-6"], minWidth: 0 },
  acts: { display: "flex", alignItems: "center", gap: space["--space-8"], flex: "none", alignSelf: "flex-end" },
  chip: {
    boxSizing: "border-box", display: "inline-flex", alignItems: "center", gap: space["--space-6"], height: 24, minWidth: 0, paddingBlock: 0, paddingLeft: 7, paddingRight: 9, borderWidth: 0, borderRadius: radius["--radius-pill"], backgroundColor: color["--btn"],
    boxShadow: `0 0 0 0.5px ${color["--ring-btn-hover"]}, ${shadow["--shadow-panel"]}`, fontSize: type["--font-size-xs"], fontWeight: type["--weight-regular"], fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap", color: color["--text-1"],
  },
  press: { backgroundColor: { default: color["--btn"], ":hover": color["--btn-hover"] } },
  dim: { color: color["--text-3"] },
  icon: { display: "grid", placeItems: "center", minWidth: 8, color: color["--text-3"] },
});

const dyn = stylex.create({ at: (left: number, width: number) => ({ translate: `${left}px 0`, width }) });
