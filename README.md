# Meet IBM Bob

Scroll-driven story for the IBM workshop at STU FEI Bratislava ("Building Responsibly with AI"). Slides are in English. Presenter notes (Slovak) are private and are not part of this repository.

Built with Next.js (static export), Tailwind, GSAP, Lenis and Three.js.

## Run it

**Option 1: on GitHub Pages (no install)**

Open https://tatianavybostok.github.io/Meet-IBM-Bob/ in Chrome, Edge or Safari. This works only after GitHub Pages is enabled for the repository (Settings, Pages, Source: GitHub Actions).

**Option 2: on your computer**

You need Node.js 20 or newer.

```bash
git clone git@github.com:TatianaVybostok/Meet-IBM-Bob.git
cd Meet-IBM-Bob
npm install
npm run dev
```

Open http://127.0.0.1:3000.

**Option 3: production build (more stable for presenting)**

```bash
npm install
npm run build
npm start
```

`npm start` serves the `out` folder and prints the address, usually http://localhost:3000.

## Controls

| Key | Action |
|-----|--------|
| `←` `→` | Previous / next chapter |
| `N` | Open or close the presenter notes panel (empty in the public version) |
| `M` | Turn animations off or on |

Click into the window once before using the keys.

## Present full screen without browser bars

```bash
open -na "Google Chrome" --args --kiosk http://localhost:3000
```

Quit with `Cmd + Q`. Use `--app=http://localhost:3000` instead of `--kiosk` for a window without tabs or address bar. On Windows use `F11`.

## Where things are

| File | What it holds |
|------|---------------|
| `lib/content.ts` | All slide text and tiles |
| `lib/notes.ts` | Presenter notes. Private, gitignored. Created empty from `lib/notes.example.ts` on first run |
| `components/visuals.tsx` | The interactive visual for each chapter |
| `components/Story.tsx` | Scrolling, layout and presenter panel |
| `public/` | Images |

## Deploy

Every push to `main` builds the site and publishes it to GitHub Pages (`.github/workflows/deploy.yml`). The build uses `NEXT_PUBLIC_BASE_PATH=/Meet-IBM-Bob`. Locally this variable is empty.

If you rename the repository, change `/Meet-IBM-Bob` in `.github/workflows/deploy.yml`.

## Note

Presenter notes are not published. `lib/notes.ts` is in `.gitignore`, so the public site shows an empty notes panel.
