<p align="center"><img src="public/images/cover.webp" alt="Sugacoat showing highlighted TypeScript code in a dark window" width="100%"></p>

# Sugacoat

Turn code into a clean image you can share. Paste code, pick a theme and a background, then export a PNG or an SVG. Highlighting is done by [Sugar High](https://github.com/huozhi/sugar-high) by Jiachi Liu (huozhi) at Vercel. Everything runs in your browser. There are no accounts, no uploads and no analytics. The current scene is stored in the URL hash, so a link restores the exact image.

Live at https://sugacoat.vercel.app

## Run it

```bash
pnpm install
pnpm dev
```

Open the local URL printed by Vite. Other commands:

```bash
pnpm test
pnpm typecheck
pnpm lint
pnpm verify
pnpm build
```

## Add a theme

All ten Sugar High themes are included: Taffy, Vercel, VS Code, One Dark Pro, Monokai, Minimal, Gruvbox, Tokyo Night, Nord Light and Soft Minimal. Create one file per theme variant in `src/core/themes/` following `src/core/themes/types.ts` (the `CodeTheme` interface). Every token color must reach a contrast ratio of at least 4.5 to 1 against the theme background. The test in `tests/themes.contrast.test.ts` checks this. Then add the theme to the `THEMES` array in `src/core/themes/index.ts` and add its light or dark pairing in `src/core/themes/pairs.ts`.

## Add wallpapers

Drop WebP files into `src/assets/wallpapers/`. They are picked up automatically and labelled from their file names. The app works with an empty folder too, showing only gradients and solid colors.

## Notes

The image is built as a real SVG from Sugar High tokens, so the preview and the export match exactly. PNG export rasterizes that same SVG at 2x or 3x. Keyboard shortcuts: Control or Command plus the bracket keys indent and outdent a selection. Tab always moves focus.

## Credits

Built with Sugar High by Jiachi Liu (huozhi) at Vercel: https://github.com/huozhi/sugar-high
