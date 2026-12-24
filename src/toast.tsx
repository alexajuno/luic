import * as stylex from "@stylexjs/stylex";
import { type Ref, useEffect, useLayoutEffect, useRef } from "react";
import { floor } from "./floor";
import { Kbd } from "./Kbd";
import { inField, pressed } from "./keys";
import { ease, media } from "./media.stylex";
import { createStore, useStore } from "./store";
import { color, part, radius, shadow, space, type } from "./tokens.stylex";

export type ToastAction = { label: string; kbd?: string; run: () => unknown };

const toasts = createStore<{ text: string; action?: ToastAction; id: number } | null>(null);
let count = 0;

export const toast = (text: string, act?: ToastAction) => toasts.set({ text, action: act, id: ++count });

export function hideToast(id?: number) {
  if (id === undefined || toasts.get()?.id === id) toasts.set(null);
}

export function ToastHost() {
  const t = useStore(toasts);
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const place = () => {
      el.style.bottom = "";
      const r = el.getBoundingClientRect();
      for (const box of document.querySelectorAll("[data-ui=composer]")) {
        const b = box.getBoundingClientRect();
        if (b.left < r.right && r.left < b.right && b.top < r.bottom && r.top < b.bottom) el.style.bottom = `${innerHeight - b.top + 8}px`;
      }
    };
    place();
    const drawn = new MutationObserver(place);
    drawn.observe(document.body, { childList: true, subtree: true });
    return () => drawn.disconnect();
  }, [t]);
  useEffect(() => {
    if (!t) return;
    const timer = setTimeout(() => hideToast(t.id), t.action ? 8000 : 3000);
    const onKey = (e: KeyboardEvent) => {
      if (!t.action?.kbd || e.defaultPrevented || inField(e) || pressed(e) !== t.action.kbd) return;
      e.preventDefault();
      hideToast(t.id);
      t.action.run();
    };
    addEventListener("keydown", onKey);
    return () => { clearTimeout(timer); removeEventListener("keydown", onKey); };
  }, [t]);
  if (!t) return null;
  return <Toast key={t.id} ref={ref} text={t.text} action={t.action && { ...t.action, run: () => { hideToast(t.id); t.action!.run(); } }} />;
}

export function Toast({ text, action: act, xstyle, ref }: { text: string; action?: ToastAction; xstyle?: stylex.StyleXStyles; ref?: Ref<HTMLDivElement> }) {
  return (
    <div data-ui="toast" role="status" ref={ref} {...stylex.props(s.toast, !act && s.bare, xstyle)}>
      <span>{text}</span>
      {act && (
        <>
          <button type="button" data-ui="toast-action" onClick={act.run} {...stylex.props(floor.button, s.act)}>{act.label}</button>
          {act.kbd && <Kbd>{act.kbd}</Kbd>}
        </>
      )}
    </div>
  );
}

const rises = stylex.keyframes({ from: { opacity: 0, translate: "0 8px" } });

const s = stylex.create({
  toast: {
    animationName: { default: rises, [media.still]: "none" }, animationDuration: "0.24s", animationTimingFunction: ease.spring,
    position: "fixed",
    right: { default: 16, [media.phone]: 8 },
    left: { default: null, [media.phone]: 8 },
    bottom: { default: `calc(${part["--status-bar-h"]} + 32px)`, [media.phone]: `calc(${part["--floor"]} + 8px)` },
    zIndex: 40, display: "flex", alignItems: "center", gap: space["--space-8"], height: 40,
    paddingBlock: 0, paddingLeft: 14, paddingRight: 8,
    backgroundColor: color["--bg-pop"], borderWidth: "0.5px", borderStyle: "solid", borderColor: color["--border-pop"],
    borderRadius: radius["--radius-field"], boxShadow: shadow["--shadow-pop"], fontSize: type["--font-size-sm"], color: color["--text-1"],
  },
  bare: { paddingRight: 14 },
  act: {
    height: 26, paddingBlock: 0, paddingInline: 8, borderWidth: 0,
    backgroundColor: { default: "transparent", ":hover": color["--bg-pop-on"] }, color: color["--text-1"],
  },
});
