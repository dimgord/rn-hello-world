# React Native — Hello, world!

A minimal [React Native](https://reactnative.dev) app built with [Expo](https://expo.dev) and TypeScript.
It shows a greeting, a button and a tap counter — a starting point to learn React Native.

![Stack](https://img.shields.io/badge/Expo-SDK%2058-000?logo=expo) ![RN](https://img.shields.io/badge/React%20Native-0.88-61dafb?logo=react)

## What you need

- [Node.js](https://nodejs.org) 20 or newer (LTS recommended)
- A phone with **Expo Go** ([iOS](https://apps.apple.com/app/expo-go/id982107779) / [Android](https://play.google.com/store/apps/details?id=host.exp.exponent)) — or just a web browser
- Optional: [go-task](https://taskfile.dev) for the `task …` shortcuts

No Xcode or Android Studio needed to start.

## Run it

```bash
git clone https://github.com/dimgord/rn-hello-world.git
cd rn-hello-world
npm install
npx expo start
```

- **Phone:** scan the QR code in the terminal with the camera (iOS) or Expo Go (Android). Phone and computer must be on the same Wi-Fi.
- **Browser:** press `w` in the terminal (or run `npm run web`).
- **Simulator:** press `i` (iOS, needs Xcode) or `a` (Android, needs Android Studio).

Edit `App.tsx` and save — the app reloads instantly.

## Project layout

```
App.tsx              the screen — start here
index.ts             entry point, registers App
app.json             app name, icons, platform settings
app.config.js        adds the version from version.md
version.md           version + revision (single source of truth)
version.ts           generated from version.md, shown in the app
scripts/             helper scripts
assets/              icons and splash image
AGENTS.md            Expo's guidance for AI coding assistants
```

## Useful commands

| npm                   | task               | what it does                          |
|-----------------------|--------------------|---------------------------------------|
| `npx expo start`      | `task start`       | dev server + QR code                  |
| `npm run ios`         | `task ios`         | iOS Simulator / iPhone                |
| `npm run android`     | `task android`     | Android emulator / phone              |
| `npm run web`         | `task web`         | run in the browser                    |
| `npm run typecheck`   | `task typecheck`   | TypeScript check                      |
| `npm run lint`        | `task lint`        | ESLint                                |
| `npm run version:sync`| `task version:sync`| copy version.md → version.ts, package.json |
|                       | `task check`       | all of the above + a web build        |

## Versioning

Change `version.md` only, then run `npm run version:sync`.
`app.config.js` reads the same file, so the revision also becomes the iOS `buildNumber` and the Android `versionCode`.
History lives in [PROGRESS.md](PROGRESS.md).

## Where to go next

1. [React Native tutorial](https://reactnative.dev/docs/tutorial) — core components, state, props
2. [Expo tutorial](https://docs.expo.dev/tutorial/introduction/) — builds a small image app step by step
3. [Expo Router](https://docs.expo.dev/router/introduction/) — screens and navigation
4. [EAS Build](https://docs.expo.dev/build/introduction/) — build real `.ipa` / `.apk` files in the cloud

## License

MIT — see [LICENSE](LICENSE).
