import { createStore } from "./store";

export type SwitchApp = { name: string; href: string; mark: string };
type Left = { name: string; href: string };

const LIST = "apps", LEFT = "apps left";

function kept<T>(store: Storage, key: string): T[] {
  try {
    const found = JSON.parse(store.getItem(key) ?? "[]");
    return Array.isArray(found) ? found : [];
  } catch {
    return [];
  }
}

function settle(but?: string) {
  for (const motion of document.getAnimations()) {
    const effect = motion.effect as KeyframeEffect | null;
    if (effect?.pseudoElement?.startsWith("::view-transition") || (but && effect?.target?.closest(but)) || effect?.getComputedTiming().endTime === Infinity) continue;
    motion.finish();
  }
}

export function createApps(self: SwitchApp) {
  const known = kept<SwitchApp>(localStorage, LIST), list = createStore(known.some((app) => app.name === self.name) ? known : [self]);
  const trail = () => kept<Left>(sessionStorage, LEFT).filter((left) => left.name !== self.name);
  const elsewhere = () => list.get().some((app) => app.href.length > self.href.length && location.pathname.startsWith(app.href));
  const leave = () => { if (!elsewhere()) sessionStorage.setItem(LEFT, JSON.stringify([{ name: self.name, href: location.href }, ...trail()])); };
  addEventListener("pagehide", leave);
  const go = (app: SwitchApp) => location.assign(trail().find((left) => left.name === app.name)?.href ?? app.href);
  return {
    list,
    go,
    whole(but?: string) {
      if (document.documentElement.dataset.whole !== undefined) return;
      settle(but);
      document.documentElement.dataset.whole = "";
    },
    take(apps: SwitchApp[]) {
      const next = JSON.stringify(apps);
      if (next === JSON.stringify(list.get())) return;
      localStorage.setItem(LIST, next);
      list.set(apps);
    },
    last() {
      const others = list.get().filter((app) => app.name !== self.name), left = trail().find(({ name }) => others.some((app) => app.name === name));
      const app = others.find(({ name }) => name === left?.name) ?? others[0];
      if (app) go(app);
    },
  };
}
