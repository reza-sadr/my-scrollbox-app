# my-scrollbox-app

An Expo-managed React Native app that turns your phone into a scrolling LED-style marquee. Type a message in portrait, rotate to landscape, and watch it scroll across the screen.

## Stack

- Expo SDK 54 (New Architecture enabled)
- React 19 / React Native 0.81
- Google Fonts via `@expo-google-fonts` (`ShareTechMono`, `VT323`)

## Getting started

```sh
npm install
npm start
```

Then run on a target:

```sh
npm run ios
npm run android
npm run web
```

## How it works

- **Portrait** — editor screen. Type your message, pick a color from the palette, tap the background to dismiss the keyboard and cycle color.
- **Landscape** — full-screen marquee. The text scrolls horizontally using `requestAnimationFrame`, sized so one glyph fills the screen vertically. Tap to cycle color.

Orientation is detected via `useWindowDimensions()` in `App.js`; `app.json` sets `orientation: "default"` to allow both.

## Layout

- `App.js` — top-level state (`text`, `colorIdx`, `speed`), font loading, orientation switch.
- `src/theme.js` — `TICKER_PALETTE` (7 neon colors), font family constants.
- `src/utils.js` — `clamp`, `withAlpha`.
- `src/screens/PortraitScreen.js` — editor UI.
- `src/screens/LandscapeScreen.js` — marquee renderer.

## Notes

- No linter, formatter, or test runner is configured.
- `index.js` uses `registerRootComponent` so the app runs in both Expo Go and native builds.
- To add a new font, load it via `useFonts` in `App.js` — the app renders a black placeholder until fonts are ready.
