# luic

Linear-style UI components for React, in dark and light: the tokens, 70 or so parts from a button to a date picker, a command menu and a chat composer, charts and tables, and the frame of a page. The look was measured on linear.app. luic is not made by Linear and has no connection to it.

It ships as [StyleX](https://stylexjs.com) source, and the app that uses it compiles it together with its own styles, so there is one stylesheet and nothing is in it twice.

## Use it

```bash
pnpm add github:alexajuno/luic @stylexjs/stylex react react-dom
pnpm add -D @stylexjs/unplugin @vitejs/plugin-react vite
```

```ts
// vite.config.ts
import stylex from "@stylexjs/unplugin";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig(({ command }) => ({
  plugins: [
    stylex.vite({ useCSSLayers: false, lightningcssOptions: { errorRecovery: command === "serve" } }),
    react(),
  ],
}));
```

The plugin finds luic by itself. `errorRecovery` keeps the dev server going while StyleX has not yet read every media query.

```tsx
import { Button, Card, GLYPH, MenuHost, openMenu, ToastHost, toast } from "luic";
import { color } from "luic/tokens.stylex";
import { watchTheme } from "luic/theme";
import "luic/luic.css";

watchTheme();

export function App() {
  return (
    <>
      <Card title="Issue">
        <Button variant="primary" icon={GLYPH.plus} onClick={(e) => openMenu({ anchor: e.currentTarget, items: () => [{ label: "Done", run: () => toast("Moved to Done") }] })}>Move</Button>
      </Card>
      <MenuHost />
      <ToastHost />
    </>
  );
}
```

- **Your own styles** read the same tokens, `color["--text-2"]`, and place a part with its `xstyle` prop.
- **Menus, toasts and the picture viewer** draw where `MenuHost`, `ToastHost` and `ViewerHost` stand, once each near the root. `installTooltips()` turns every `title` into luic's tooltip.
- **Linear's icons**, all 347, are in `luic/linear` under Linear's own names, `import { Robot } from "luic/linear"`, and only the ones you import reach your bundle. `luic/drawn` has 29 that Linear lacks, drawn in the same weight: battery, volume and Wi-Fi levels, media keys, power and more.
- **Links** are plain `<a>`. To send them through a router, give `LinkAs` a component that takes `href`.
- **The theme** follows the system. `pinTheme("dark")` from `luic/theme` pins it.

## See it

`pnpm install`, then `pnpm dev` opens the gallery on http://127.0.0.1:8770: every part in each of its states, every icon and every token.

## Licence

MIT, save what is not luic's to license: the icons in `src/linear.tsx` are Linear's, and some of them are other companies' logos; the battery case, bolt, speaker, bell and microphone in `src/drawn.tsx` start from Linear's. The Inter font in `src/fonts` is under the SIL Open Font License, whose text is beside it.
