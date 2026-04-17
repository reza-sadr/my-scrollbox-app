# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Expo-managed React Native app (SDK 54, React 19, RN 0.81). A "scrollbox" broadcast display: portrait is the editor, landscape is a full-screen LED-style marquee that scrolls the typed message. Orientation is driven by `useWindowDimensions()` in `App.js` — `app.json` sets `orientation: "default"` so both orientations are allowed. New Architecture is enabled (`app.json` → `newArchEnabled: true`); prefer libraries that are New Architecture compatible.

## Commands

- `npm start` — start the Expo dev server (Metro)
- `npm run ios` / `npm run android` / `npm run web` — launch on a specific target

No linter, formatter, or test runner is configured. If adding one, wire it into `package.json` scripts so future sessions can find it.

## Entry point

`index.js` registers `App.js` as the root via `registerRootComponent` — it works for both Expo Go and native builds, so do not replace it with a bare `AppRegistry.registerComponent` call.

## Layout

- `App.js` — holds top-level state (`text`, `colorIdx`, `speed`), loads Google Fonts via `@expo-google-fonts/*`, and switches between `PortraitScreen` and `LandscapeScreen` based on `width > height`. Wraps everything in `SafeAreaProvider`.
- `src/theme.js` — `TICKER_PALETTE` (7 neon colors), `MONO` (`ShareTechMono_400Regular`) for UI chrome, `LED` (`VT323_400Regular`) for the marquee.
- `src/utils.js` — `clamp`, `withAlpha(hex, aa)` (appends a 2-char alpha to a 6-char hex).
- `src/screens/PortraitScreen.js` — editor UI: `TextInput`, palette dots, rotation hint. Tapping the background dismisses the keyboard AND cycles color.
- `src/screens/LandscapeScreen.js` — marquee: uses `requestAnimationFrame` to advance `offset` at `speed` px/sec, measures text width via `onLayout`, font size = `Math.floor(height)` so one glyph fills the screen vertically. Tap cycles color.

## Fonts

Google fonts are loaded in `App.js` via `useFonts`. The `expo-font` plugin is declared in `app.json`. If you add a new font, load it through `useFonts` (don't bypass the loading gate — `App.js` renders a black placeholder until `fontsLoaded` is true).
