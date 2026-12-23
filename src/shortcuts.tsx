import { type ReactNode, useEffect, useRef } from "react";
import { GLYPH } from "./icons";
import { inField, moves, pressed } from "./keys";
import { closeMenu, openMenu, menuOpen, type MenuItem } from "./menu";

export type Shortcut = { name: string; keys: string; run: () => unknown; group?: string; icon?: ReactNode; words?: string; also?: string };

const WAIT = 1200;

export const tipOf = ({ name, keys }: Pick<Shortcut, "name" | "keys">) => (keys ? `${name}  ${/^(Ctrl|Shift) /.test(keys) ? keys : keys.split(" ").join(" then ")}` : name);

export function useShortcuts(all: Shortcut[]) {
  const now = useRef(all);
  now.current = all;
  useEffect(() => {
    let first = "", timer = 0;
    const forget = () => { first = ""; clearTimeout(timer); };
    const onKey = (e: KeyboardEvent) => {
      const key = pressed(e), by = (keys: string) => now.current.find((s) => s.keys === keys || s.also === keys);
      if (!key || e.isComposing || menuOpen() || document.querySelector("[aria-modal=true]") || (inField(e) && !key.startsWith("Ctrl "))) return;
      const found = (first && by(`${first} ${key}`)) || by(key);
      const starts = !found && now.current.some((s) => s.keys.startsWith(`${key} `));
      forget();
      if (!found && !starts) return;
      e.preventDefault();
      if (found) return void (e.repeat && !moves(e.key) ? null : found.run());
      first = key;
      timer = window.setTimeout(forget, WAIT);
    };
    addEventListener("keydown", onKey);
    return () => { removeEventListener("keydown", onKey); forget(); };
  }, []);
}

function found(all: Shortcut[], query: string): MenuItem[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean), groups = [...new Set(all.map((s) => s.group ?? ""))];
  return all
    .filter((s) => words.every((w) => `${s.name} ${s.group ?? ""} ${s.words ?? ""}`.toLowerCase().includes(w)))
    .sort((a, b) => groups.indexOf(a.group ?? "") - groups.indexOf(b.group ?? ""))
    .map((s) => ({ label: s.name, icon: s.icon, group: groups.indexOf(s.group ?? ""), heading: s.group, keys: s.keys ? s.keys.split(" ") : undefined, run: s.run }));
}

export function openCommands(all: Shortcut[], { placeholder = "Type a command or search…", foot = "Open" }: { placeholder?: string; foot?: string } = {}) {
  if (menuOpen()) closeMenu();
  openMenu({ command: true, filter: "input", icon: GLYPH.search, placeholder, foot, items: (query) => found(all, query) });
}
