# luic

Linear UI components: the parts of an app that looks and feels like Linear, in a package of their own, so a new app starts from them. They came out of desk (github.com/alexajuno/desk, `apps/web/src/ui`), where Linear's look was measured. This repo is public: nothing of the user's own data goes into its code, gallery or commits.

## Layers

1. **Tokens**, `src/tokens.stylex.ts`: every token once with its default, Linear's dark. Each is keyed by its CSS name, so StyleX keeps the name and `src/themes.css` can set it by theme. A role (`--text-2`) says what a colour is for; a component token (`--btn`) defaults to a role.
2. **The base**: `floor.ts`, what every button and field starts from; `link.tsx`, `store.ts`, `keys.ts`, `dates.ts`, `sx.ts`; `icons.tsx`, the icons luic's own parts use, which an app swaps with `setIcons`; `linear.tsx`, every icon in linear.app's sprite as read on 27 Dec 2026, under Linear's names, each an export of `luic/linear` so an app's bundle holds only those it imports. A `2` at a name's end is a second drawing Linear keeps under that name. Take an icon from there before drawing one. `drawn.tsx`, the entry `luic/drawn`, holds the icons Linear lacks, drawn here on its grid: lines 1.5 thick, shapes from 1 to 15, solid where Linear's are. The user's desktop (`~/.config/hypr/luic`) reads both, so a name there is not changed alone.
3. **Parts**, one file each in `src/`, made of the ones below them.
4. **What draws over the page**: `menu.tsx`, `confirm.tsx`, `DatePicker.tsx`, `toast.tsx`, `tooltip.ts`, `Viewer.tsx`. An app calls a function (`openMenu`, `toast`) and mounts its host once. `shortcuts.tsx` takes one list of commands and gives the keys (`useShortcuts`), the command menu (`openCommands`) and each tooltip's words (`tipOf`), so a key is written once. `apps.ts` is for apps that share one address: `createApps` keeps the list `AppSwitch` draws, the page each app was left on, and the way back to it; with `apps.css` in every one of them, and `<style>@view-transition { navigation: auto; types: app; }</style>` written in each page's own head, the page left stays on screen until the next app calls `whole()`.
5. **The gallery**, `gallery/sections/`: each part in each state. Look there before adding one.

## Rules

- luic knows nothing of the app using it: no router, store or fetch. A part that navigates or opens something takes a link or a callback. `pnpm check` fails on an import of anything but React, StyleX and luic's own files.
- A part belongs here when a second app could use it as it is. What only one app means, such as its own colours, stays in that app, as StyleX vars of its own that default to a token here.
- Before drawing a form luic has none of, look at how Linear draws it, on linear.app or in its docs, and copy that. The bar chart, the table and the metric block are Linear's Insights and Dashboards, taken from the pictures in its docs (linear.app/docs/insights, linear.app/docs/dashboards), so their sizes are read off pictures, not measured. `LineChart` is its cycle and project graph: a solid line for what is done, a dotted one for the target (linear.app/docs/project-graph). `CreateCard` and `OptionsBox` are its Create new card and its Display panel, measured in the app on 24 Dec 2026. Linear draws no calendar with hours: `TimeGrid` is desk's own day view, laid out as Google Calendar's day and week are, drag to create included, and `MonthGrid` is that calendar's month.
- A colour is written out only in `src/tokens.stylex.ts` and `src/themes.css`, save the ones of Linear's own logo mark, `LinearAi`, in `src/linear.tsx`.
- A caller places a part with `xstyle` and never restyles it. A kind or size it lacks becomes a prop, shown in the gallery.
- In `floor.ts`, or any style a part builds on, write padding as the shorthand. StyleX lets a longhand win over a shorthand whatever the order, so a base with `paddingInline` beats a part's own `padding: 0`.
- Token names are desk's, so that desk can move onto luic with its themes as they are. Don't rename one before it has.

## Checks

```bash
pnpm check            # types, colours, imports, every part in the gallery
pnpm build            # the gallery, into out/gallery
pnpm check:package    # packs luic, installs it in an empty app, type checks and builds that app
```

It ships uncompiled: StyleX compiles it inside each app, so one stylesheet holds the app's styles and luic's. `"private": true` in `package.json` keeps it off npm until the user publishes it there.
