# luic

Linear UI components, the user's name for it (23 Dec 2026): "maybe it's time to build a linear's component library. that would be a separate modules. helping us building apps with linear's feel faster". It was taken out of desk's `apps/web/src/ui`, where Linear's look was measured, and keeper is its first app.

## Layers

1. **Tokens**, `src/tokens.stylex.ts`: every token once with its default, Linear's dark. Each is keyed by its CSS name, so StyleX keeps the name and `src/themes.css` can set it by theme. A role (`--text-2`) says what a colour is for; a component token (`--btn`) defaults to a role.
2. **Small parts**: `Button`, `BareButton`, `IconButton`, `Segment`, `LabelChip`, `LabelDot`, `Pill`. They read only tokens.
3. **Larger parts**: `Card`, `Bar`, `BarTitle`, `Scroll`, made of the ones above.
4. **The gallery**, `gallery/`: each part in each state. Look there before adding one.

## Rules

- luic knows nothing of the app using it: no router, store or fetch. A part that navigates or opens something takes a link or a callback. `pnpm check` fails on an import of anything but React, StyleX and luic's own files.
- A part or a token comes in when a second app needs it, not before. One app's own colours (desk's issue states, keeper's uses of an hour) stay in that app, as StyleX vars of its own that default to a token here.
- A colour is written out only in `src/tokens.stylex.ts` and `src/themes.css`.
- A caller places a part with `xstyle` and never restyles it. A kind or size it lacks becomes a prop, shown in the gallery.
- Icons are drawn by us. desk holds some from Linear's own sprite; those stay out, since this package is meant for npm.
- Token names are desk's, so that desk can move onto luic with its themes as they are. Don't rename one before it has.

## Checks

```bash
pnpm check            # types, colours, imports, every part in the gallery
pnpm build            # the gallery, into out/gallery
pnpm check:package    # packs luic, installs it in an empty app, type checks and builds that app
```

It ships uncompiled: StyleX compiles it inside each app, so one stylesheet holds the app's styles and luic's, and nothing is there twice. `"private": true` in `package.json` stays until the user publishes it.
