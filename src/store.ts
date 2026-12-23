import { useSyncExternalStore } from "react";

export type Store<T> = { get: () => T; set: (value: T) => void; subscribe: (heard: () => void) => () => void };

export function createStore<T>(value: T): Store<T> {
  const heard = new Set<() => void>();
  return {
    get: () => value,
    set: (next) => { value = next; for (const run of heard) run(); },
    subscribe: (run) => { heard.add(run); return () => { heard.delete(run); }; },
  };
}

export const useStore = <T>(store: Store<T>) => useSyncExternalStore(store.subscribe, store.get, store.get);
