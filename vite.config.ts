import stylex from "@stylexjs/unplugin";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const modern = (version: number) => version << 16;

export default defineConfig(({ command }) => ({
  plugins: [
    stylex.vite({
      useCSSLayers: false,
      lightningcssOptions: { errorRecovery: command === "serve", targets: { chrome: modern(120), firefox: modern(128), safari: modern(17) } },
    }),
    react(),
  ],
  build: { outDir: "../out/gallery", emptyOutDir: true },
}));
