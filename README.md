# luic

Linear-style UI components for React: the tokens, the small parts and the page frame, in dark and light. The look was measured on linear.app for desk, and luic is not made by or connected to Linear.

It ships as StyleX source, so the app that uses it compiles it with its own styles. An app needs `@stylexjs/unplugin` in its bundler, which finds luic by itself.

```tsx
import { Button, Card, GLYPH } from "luic";
import { color } from "luic/tokens.stylex";
import { watchTheme } from "luic/theme";
import "luic/luic.css";

watchTheme();
```

An app's own styles read the same tokens, `color["--text-2"]`, and place a part with its `xstyle` prop.

`pnpm dev` opens the gallery on http://127.0.0.1:8770: every part in each of its states, every icon and every token.
