# Progress

## Rev 2 — 1.0.0 (2026-12-31)

README: the clone command had the placeholder `<this repo URL>`; it now has the real address `https://github.com/dimgord/rn-hello-world.git`, so a newcomer can copy the line as is. The repo went public on GitHub after Rev 1.

Files: `README.md`, `version.md`, `version.ts`, `PROGRESS.md`. Version stays 1.0.0, revision 2 (shown as v1.0.0.2, iOS buildNumber 2, Android versionCode 2).

## Rev 1 — 1.0.0 (2026-12-31)

First version: a Hello World starter for learning React Native.

- Scaffolded with `create-expo-app` (template `blank-typescript`): Expo SDK 58, React Native 0.88, React 19.3, TypeScript 6.
- `App.tsx`: greeting, a `Pressable` button with a `useState` tap counter, the version at the bottom. Shows the three basics first: components, styles, state.
- Web support (`react-dom`, `react-native-web`) so the app also runs in a browser without a phone.
- ESLint via `eslint-config-expo` (`npm run lint`).
- Versioning: `version.md` is the single source. `scripts/sync-version.js` writes `version.ts` and the `package.json` version; `app.config.js` reads `version.md` and sets `version`, iOS `buildNumber` and Android `versionCode` (= revision). `app.json` keeps no version of its own, so nothing can drift.
- `Taskfile.yml` with `start` (alias `run`), `ios`, `android`, `web`, `typecheck`, `lint`, `build:web`, `version:sync` and a `check` gate.
- `LICENSE`: the template's MIT license named Expo as the holder; replaced with MIT for this project.
- `AGENTS.md` and `.claude/settings.json` come from the Expo template (guidance for AI assistants); kept.

Files: `App.tsx`, `app.json`, `app.config.js`, `eslint.config.js`, `package.json`, `version.md`, `version.ts`, `scripts/sync-version.js`, `Taskfile.yml`, `README.md`, `PROGRESS.md`, `LICENSE`.

Checks: `task check` — version sync, `tsc --noEmit`, `expo lint`, `expo export --platform web`.
