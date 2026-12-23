export type Mode = "light" | "dark";

const system = () => matchMedia("(prefers-color-scheme: light)");

export const pinned = (): Mode | null => (localStorage.theme === "light" || localStorage.theme === "dark" ? localStorage.theme : null);

export function applyTheme() {
  document.documentElement.dataset.theme = pinned() ?? (system().matches ? "light" : "dark");
}

export function pinTheme(mode: Mode | null) {
  if (mode) localStorage.theme = mode;
  else localStorage.removeItem("theme");
  applyTheme();
}

export function watchTheme() {
  applyTheme();
  const light = system();
  light.addEventListener("change", applyTheme);
  addEventListener("storage", applyTheme);
  return () => {
    light.removeEventListener("change", applyTheme);
    removeEventListener("storage", applyTheme);
  };
}
