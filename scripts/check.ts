import { readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const COLOUR = /#[0-9a-f]{3,8}\b|\b(?:rgba?|hsla?|lch|oklch|lab|oklab|hwb|color-mix)\(/gi;
const COLOURS_LIVE_IN = ["src/tokens.stylex.ts", "src/themes.css"];
const ALLOWED = ["react", "@stylexjs/stylex"];

const files = (dir: string): string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? files(join(dir, e.name)) : /\.(css|tsx?)$/.test(e.name) ? [join(dir, e.name)] : []));
const read = (name: string) => readFileSync(join(root, name), "utf8");
const all = [...files(join(root, "src")), ...files(join(root, "gallery"))].map((f) => relative(root, f));
const wrong: string[] = [];

const tokens = new Set([...read("src/tokens.stylex.ts").matchAll(/^ {2}"(--[\w-]+)":/gm)].map((m) => m[1]));
for (const name of all) {
  const text = read(name);
  if (!COLOURS_LIVE_IN.includes(name)) for (const m of text.matchAll(COLOUR)) wrong.push(`${name}: ${m[0]} is a colour written out, read a token`);
  for (const m of text.matchAll(/var\((--[\w-]+)/g)) if (!tokens.has(m[1])) wrong.push(`${name}: ${m[1]} is no token`);
  if (!name.startsWith("src/")) continue;
  for (const m of text.matchAll(/(?:from|import)\s+"([^"]+)"/g)) {
    const inside = m[1].startsWith("./");
    if (!inside && !ALLOWED.includes(m[1])) wrong.push(`${name}: imports ${m[1]}, and luic knows nothing of an app`);
  }
}
for (const m of read("src/themes.css").matchAll(/^ {2}(--[\w-]+):/gm)) if (!tokens.has(m[1])) wrong.push(`src/themes.css: ${m[1]} is no token`);

const gallery = read("gallery/Gallery.tsx");
const parts = [...read("src/index.ts").matchAll(/^export \{([^}]*)\}/gm)].flatMap((m) => m[1].split(",").map((p) => p.trim())).filter((p) => /^[A-Z]\w+$/.test(p));
for (const p of parts) if (!new RegExp(`<${p}\\b|\\b${p}\\.`).test(gallery)) wrong.push(`${p} is not in the gallery`);

for (const w of wrong) console.log(w);
console.log(wrong.length ? `${wrong.length} to fix` : `${parts.length} parts and ${tokens.size} tokens, all in order`);
process.exit(wrong.length ? 1 : 0);
