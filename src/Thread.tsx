import * as stylex from "@stylexjs/stylex";
import { cloneElement, useEffect, useRef, type KeyboardEvent, type MouseEvent, type ReactNode } from "react";
import { Button } from "./Button";
import { GLYPH } from "./icons";
import { IconButton } from "./IconButton";
import { enterSends } from "./keys";
import { media } from "./media.stylex";
import { ReplyField } from "./ReplyField";
import { color, radius, space, type } from "./tokens.stylex";

const rise = stylex.keyframes({ from: { opacity: 0, transform: "translateY(4px)" } });

export function Face({ name, accent, children }: { name: string; accent?: boolean; children?: ReactNode }) {
  return <span aria-hidden="true" {...stylex.props(s.av, accent && s.accent)}>{name.slice(0, 1).toUpperCase()}{children}</span>;
}

export function ThreadCard({ rises, white, xstyle, children, ...rest }: { rises?: boolean; white?: boolean; xstyle?: stylex.StyleXStyles; children: ReactNode } & Record<`data-${string}`, string | undefined>) {
  return <div {...rest} {...stylex.props(s.card, white && s.white, rises && s.rises, stylex.defaultMarker(), xstyle)}>{children}</div>;
}

export function CommentTools({ kept, children }: { kept?: boolean; children: ReactNode }) {
  return <span {...stylex.props(s.tools, kept && s.kept)}>{children}</span>;
}

export function CommentSettled({ children }: { children: ReactNode }) {
  return (
    <span {...stylex.props(s.settled)}>
      {cloneElement(GLYPH.check, stylex.props(s.tick))}
      {children}
    </span>
  );
}

export function ResolveButton({ resolved, onClick }: { resolved: boolean; onClick: () => void }) {
  return <IconButton type="button" size="xs" round label={resolved ? "Reopen" : "Resolve"} icon={GLYPH.check} onClick={onClick} />;
}

export function MoreButton({ onClick }: { onClick: (e: MouseEvent<HTMLButtonElement>) => void }) {
  return <IconButton type="button" size="xs" round label="More" icon={GLYPH.more} onClick={onClick} />;
}

export function CommentEdit({ value, onChange, onSave, onCancel, busy, focus = true }: { value: string; onChange: (text: string) => void; onSave: () => void; onCancel: () => void; busy?: boolean; focus?: boolean }) {
  const box = useRef<HTMLTextAreaElement>(null);
  useEffect(() => {
    if (!focus) return;
    const el = box.current;
    el?.focus({ preventScroll: true });
    el?.setSelectionRange(el.value.length, el.value.length);
  }, []);
  const keys = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Escape") { e.stopPropagation(); onCancel(); }
    else if (e.key === "Enter" && enterSends(e) && !e.nativeEvent.isComposing) { e.preventDefault(); onSave(); }
  };
  return (
    <div {...stylex.props(s.edit)}>
      <textarea ref={box} rows={1} aria-label="Edit comment" value={value} onChange={(e) => onChange(e.target.value)} onKeyDown={keys} {...stylex.props(s.editText)} />
      <div {...stylex.props(s.editFoot)}>
        <Button type="button" size="sm" onClick={onCancel}>Cancel</Button>
        <Button type="button" size="sm" variant="primary" disabled={busy || !value.trim()} onClick={onSave}>Save</Button>
      </div>
    </div>
  );
}

export function Comment({ by, mine, face, divided, rises, children, ...rest }: { by: string; mine?: boolean; face?: ReactNode; divided?: boolean; rises?: boolean; children: ReactNode } & Record<`data-${string}`, string | undefined>) {
  return (
    <div {...rest} {...stylex.props(s.comment, divided && s.divided, rises && s.rises)}>
      <Face name={by} accent={mine}>{face}</Face>
      <div {...stylex.props(s.body)}>{children}</div>
    </div>
  );
}

export function CommentWho({ children }: { children: ReactNode }) {
  return <div {...stylex.props(s.who)}>{children}</div>;
}

export function CommentWhen({ children }: { children: ReactNode }) {
  return <span {...stylex.props(s.when)}>{children}</span>;
}

export function ThreadFoot({ value, onChange, onSend, resolved, onResolve, placeholder }: {
  value: string; onChange: (text: string) => void; onSend: () => void; resolved?: boolean; onResolve?: () => void; placeholder?: string;
}) {
  return (
    <div {...stylex.props(s.foot)}>
      <ReplyField value={value} onChange={onChange} onSend={onSend} placeholder={placeholder} />
      {onResolve && <Button type="button" size="lg" onClick={onResolve}>{resolved ? "Reopen" : "Resolve"}</Button>}
    </div>
  );
}

export const commentText = stylex.create({
  text: {
    marginTop: 2,
    fontFamily: type["--font"],
    fontSize: type["--font-size-md"],
    fontWeight: type["--weight-regular"],
    lineHeight: "22px",
    color: color["--text-1"],
  },
});

const s = stylex.create({
  rises: {
    animationName: { default: rise, [media.still]: "none" },
    animationDuration: { default: "0.18s", [media.still]: "0s" },
    animationTimingFunction: "ease",
  },
  card: {
    borderWidth: "0.5px",
    borderStyle: "solid",
    borderColor: color["--border-2"],
    borderRadius: radius["--radius-panel"],
    backgroundColor: color["--bg-raised"],
    overflow: "hidden",
  },
  white: { backgroundColor: color["--bg-card"] },
  tools: {
    display: "flex",
    alignItems: "center",
    gap: space["--space-2"],
    marginLeft: "auto",
    opacity: {
      default: 0,
      [stylex.when.ancestor(":hover")]: 1,
      [stylex.when.ancestor(":focus-within")]: 1,
      ":focus-within": 1,
      "@media (hover: none)": 1,
    },
  },
  kept: { opacity: 1 },
  settled: { display: "inline-flex", alignItems: "center", whiteSpace: "nowrap", gap: space["--space-4"], fontWeight: type["--weight-regular"], color: color["--text-3"] },
  tick: { width: 12, height: 12, color: color["--accent"] },
  edit: { display: "flex", flexDirection: "column", gap: space["--space-8"], marginTop: space["--space-4"] },
  editText: {
    display: "block",
    boxSizing: "border-box",
    width: "100%",
    minHeight: 56,
    maxHeight: 240,
    paddingBlock: space["--space-8"],
    paddingInline: space["--space-10"],
    borderWidth: "0.5px",
    borderStyle: "solid",
    borderColor: { default: color["--border-2"], ":focus": color["--border-3"] },
    borderRadius: radius["--radius-field"],
    outline: "none",
    resize: "none",
    fieldSizing: "content",
    backgroundColor: color["--bg-panel"],
    fontFamily: type["--font"],
    fontSize: type["--font-size-md"],
    fontWeight: type["--weight-regular"],
    lineHeight: "22px",
    color: color["--text-1"],
  },
  editFoot: { display: "flex", justifyContent: "flex-end", gap: space["--space-8"] },
  comment: { display: "flex", gap: space["--space-10"], paddingBlock: space["--space-10"], paddingInline: space["--space-12"] },
  divided: { borderTopWidth: "0.5px", borderTopStyle: "solid", borderTopColor: color["--border-1"] },
  av: {
    position: "relative",
    flex: "none",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: 20,
    height: 20,
    borderRadius: "50%",
    fontFamily: type["--font"],
    fontSize: 10,
    fontWeight: type["--weight-semibold"],
    lineHeight: "20px",
    textAlign: "center",
    backgroundColor: color["--bg-active"],
    color: color["--text-1"],
  },
  accent: { backgroundColor: color["--accent"], color: color["--on-accent"] },
  body: { flex: 1, minWidth: 0 },
  who: {
    display: "flex",
    alignItems: "center",
    gap: space["--space-6"],
    height: 18,
    fontFamily: type["--font"],
    fontSize: type["--font-size-xs"],
    fontWeight: type["--weight-medium"],
    lineHeight: "normal",
    color: color["--text-1"],
  },
  when: { fontWeight: type["--weight-regular"], color: color["--text-4"] },
  foot: {
    display: "flex",
    alignItems: "flex-end",
    gap: space["--space-8"],
    paddingBlock: space["--space-8"],
    paddingInline: space["--space-12"],
    borderTopWidth: "0.5px",
    borderTopStyle: "solid",
    borderTopColor: color["--border-1"],
  },
});
