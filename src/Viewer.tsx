import * as stylex from "@stylexjs/stylex";
import { type PointerEvent, useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { floor } from "./floor";
import { GLYPH } from "./icons";
import { keyOf } from "./keys";
import { media } from "./media.stylex";
import { createStore, useStore } from "./store";
import { color, radius, type } from "./tokens.stylex";

export type Picture = { src: string; alt?: string };

const viewer = createStore<{ pictures: Picture[]; at: number; onClose?: (at: number) => void } | null>(null);

export const viewerOpen = () => viewer.get() !== null;

export function openViewer(pictures: Picture[], at = 0, onClose?: (at: number) => void) {
  if (pictures.length) viewer.set({ pictures, at: Math.max(0, Math.min(at, pictures.length - 1)), onClose });
}

export function stepViewer(by: number) {
  const now = viewer.get();
  if (now) viewer.set({ ...now, at: (now.at + by + now.pictures.length) % now.pictures.length });
}

export function closeViewer() {
  const was = viewer.get();
  viewer.set(null);
  was?.onClose?.(was.at);
}

export function ViewerHost() {
  const now = useStore(viewer);
  return now && createPortal(<Viewer picture={now.pictures[now.at]} count={now.pictures.length > 1 ? `${now.at + 1} / ${now.pictures.length}` : null} />, document.body);
}

const KEYS: Record<string, () => void> = {
  Escape: closeViewer, ArrowLeft: () => stepViewer(-1), h: () => stepViewer(-1), ArrowRight: () => stepViewer(1), l: () => stepViewer(1),
};

function Viewer({ picture, count }: { picture: Picture; count: string | null }) {
  const box = useRef<HTMLDivElement>(null), img = useRef<HTMLImageElement>(null);
  const drag = useRef<{ x: number; y: number } | null>(null);
  const [at, setAt] = useState({ x: 0, y: 0, scale: 0 });
  const [dragging, setDragging] = useState(false);

  const fit = () => {
    const { naturalWidth: w, naturalHeight: h } = img.current!;
    if (!w) return;
    const scale = Math.min((innerWidth - 80) / w, (innerHeight - 80) / h);
    setAt({ scale, x: (innerWidth - w * scale) / 2, y: (innerHeight - h * scale) / 2 });
  };

  useLayoutEffect(() => { if (img.current!.complete) fit(); }, [picture.src]);

  useEffect(() => {
    const el = box.current!, before = document.activeElement as HTMLElement | null;
    el.focus({ preventScroll: true });
    const wheel = (e: WheelEvent) => {
      e.preventDefault();
      const k = Math.exp(-e.deltaY * 0.0015);
      setAt((was) => ({ x: e.clientX - (e.clientX - was.x) * k, y: e.clientY - (e.clientY - was.y) * k, scale: was.scale * k }));
    };
    const key = (e: KeyboardEvent) => {
      const run = !e.ctrlKey && !e.metaKey && !e.altKey && KEYS[keyOf(e)];
      if (!run) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      run();
    };
    el.addEventListener("wheel", wheel, { passive: false });
    addEventListener("keydown", key, true);
    return () => {
      el.removeEventListener("wheel", wheel);
      removeEventListener("keydown", key, true);
      before?.focus({ preventScroll: true });
    };
  }, []);

  const grab = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 || e.pointerType === "touch") return;
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { x: e.clientX - at.x, y: e.clientY - at.y };
    setDragging(true);
  };
  const move = (e: PointerEvent) => {
    const from = drag.current;
    if (from) setAt((was) => ({ ...was, x: e.clientX - from.x, y: e.clientY - from.y }));
  };

  return (
    <div ref={box} data-ui="viewer" role="dialog" aria-modal="true" aria-label={picture.alt || "Picture"} tabIndex={-1} onPointerDown={grab} onPointerMove={move}
      onLostPointerCapture={() => { drag.current = null; setDragging(false); }} onDoubleClick={fit} {...stylex.props(s.viewer, dragging && s.dragging)}>
      <img ref={img} src={picture.src} alt={picture.alt ?? ""} draggable={false} onLoad={fit} {...stylex.props(s.picture, dyn.at(`translate(${at.x}px, ${at.y}px) scale(${at.scale})`))} />
      {count && <span {...stylex.props(s.count)}>{count}</span>}
      <button type="button" data-ui="viewer-close" title="Close  Esc" aria-label="Close" onPointerDown={(e) => e.stopPropagation()} onClick={closeViewer} {...stylex.props(floor.button, s.close)}>{GLYPH.close}</button>
    </div>
  );
}

const dyn = stylex.create({ at: (v: string) => ({ transform: v }) });

const s = stylex.create({
  viewer: { position: "fixed", inset: 0, zIndex: 30, overflow: "hidden", backgroundColor: color["--bg-app"], cursor: "grab", outline: "none" },
  dragging: { cursor: "grabbing" },
  picture: { position: "absolute", top: 0, left: 0, maxWidth: "none", transformOrigin: "0 0" },
  close: {
    position: "absolute",
    top: { default: "calc(12px + env(safe-area-inset-top))", [media.phone]: "calc(8px + env(safe-area-inset-top))" },
    right: { default: 12, [media.phone]: 8 },
    justifyContent: "center",
    width: { default: 28, [media.phone]: 40 },
    height: { default: 28, [media.phone]: 40 },
    padding: 0,
    color: { default: color["--text-3"], ":hover": color["--text-1"] },
    backgroundColor: { default: "transparent", ":hover": color["--bg-active"] },
  },
  count: {
    display: { default: null, [media.phone]: "none" },
    position: "absolute",
    bottom: 16,
    left: "50%",
    transform: "translateX(-50%)",
    paddingBlock: 4,
    paddingInline: 12,
    borderWidth: "0.5px",
    borderStyle: "solid",
    borderColor: color["--border-3"],
    borderRadius: radius["--radius-pill"],
    fontSize: type["--font-size-xs"],
    fontVariantNumeric: "tabular-nums",
    color: color["--text-3"],
    backgroundColor: color["--bg-raised"],
    pointerEvents: "none",
  },
});
