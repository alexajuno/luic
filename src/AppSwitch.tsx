import * as stylex from "@stylexjs/stylex";
import { color, motion, radius, space } from "./tokens.stylex";

export type SwitchApp = { name: string; href: string; mark: string; title?: string };
export type AppSwitchProps = { apps: SwitchApp[]; at: string; xstyle?: stylex.StyleXStyles };

export function AppSwitch({ apps, at, xstyle }: AppSwitchProps) {
  return (
    <nav aria-label="Apps" data-ui="app-switch" {...stylex.props(s.apps, xstyle)}>
      {apps.map((app) => {
        const here = app.name === at;
        return (
          <a key={app.name} href={app.href} aria-label={app.name} aria-current={here ? "true" : undefined} title={app.title ?? app.name} data-tip-side="right"
            onClick={here ? (e) => e.preventDefault() : undefined} {...stylex.props(stylex.defaultMarker(), s.app, here && s.here)}>
            <AppMark src={app.mark} dim={!here} />
          </a>
        );
      })}
    </nav>
  );
}

export function AppMark({ src, dim, size = 18 }: { src: string; dim?: boolean; size?: number }) {
  return <img src={src} alt="" width={size} height={size} draggable={false} {...stylex.props(s.mark, dim && s.dim)} />;
}

const s = stylex.create({
  apps: { display: "flex", flexDirection: "column", flex: "none", gap: space["--space-4"] },
  app: {
    display: "grid",
    placeItems: "center",
    width: 28,
    height: 28,
    borderRadius: radius["--radius-field"],
    backgroundColor: { default: "transparent", ":hover": color["--bg-side-hover"] },
    transitionProperty: "background-color",
    transitionDuration: motion["--duration-quick"],
  },
  here: { backgroundColor: { default: color["--bg-active"], ":hover": color["--bg-active"] }, cursor: "default" },
  mark: { display: "block", transitionProperty: "opacity, filter", transitionDuration: motion["--duration-quick"] },
  dim: { opacity: { default: 0.5, [stylex.when.ancestor(":hover")]: 1 }, filter: { default: "grayscale(1)", [stylex.when.ancestor(":hover")]: "none" } },
});
