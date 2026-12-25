# SE Exam Reels: Software Engineering (24IS52)

A mobile-first revision app for Software Engineering, Units 1 to 5, using the terms from Sommerville's 10th edition.
Each topic comes as a short animated reel with two characters (Toasty asks, Chai Sir explains), then exam points, a mind map, a quiz, flashcards, written answers with model answers and marking points, mock tests and a printable cheat sheet.

The app is fully static: no backend, no login, no API keys. It works offline once installed.

## Run it

You need Node 24 or newer.

```sh
npm install
npm run dev        # http://localhost:5173
npm run build      # validate content, typecheck, build to dist/
npm run preview    # serve dist/ (service worker works here, not in dev)
```

## Edit content

All study content lives in typed files, one per unit: `src/content/unit1.ts`, `unit2.ts`, and so on.

- The syllabus order is in `src/content/syllabus.ts`. Topics must follow it exactly.
- Each topic needs an id, a title, the idea, a reel script, exam points, a diagram, a memory trick, a common mistake, 3 quiz questions with reasons, 3 flashcards, exam questions with model answers and marking points, and an importance (1 to 3 stars).
- In reel lines, `[3]` moves the scene to step 3 at that word. Each topic's scene lives in `src/reel/scenes/uN.tsx` under the same key as `reel.scene`.
- Tag a question `cie` only if it appeared in a real paper, and give its `paper`. Use `likely` or `read` for everything else.
- `npm run validate` checks everything: missing fields, syllabus order, quiz shape, answer length for the marks, reel length (35 to 60 s), and diagram bounds. The build fails if it finds a problem.
- `npm run coverage` regenerates `COVERAGE.md`.
- A unit appears in the app only after its `ready` is set to `true` in `src/content/units.ts`.
- The exam countdown reads `EXAM_DATE` in `src/config.ts` (for example `'2027-01-12'`). Leave it empty to hide the countdown.

## Voice audio

Audio is made on your own computer and committed. CI never generates it.

```sh
pip install edge-tts          # ffmpeg must also be on PATH
npm run audio -- --unit 1               # every reel in unit 1
npm run audio -- --unit 1 --reel 3      # one reel
python scripts/make_audio.py --pron-test   # audio-review/pronunciation-check.mp3
```

Each reel becomes `public/audio/uN/rNN.mp3` (mono, loudness-normalised) plus `rNN.json` (word timings and a loudness envelope for mouth movement).
Unchanged lines are taken from `scripts/.audio-cache`. If you change a reel's words, generate it again, or the app falls back to estimated timings and the browser voice. `npm run validate` warns about stale audio.
To change how a word is spoken, edit `scripts/pronunciations.json`.

## Test

```sh
npm test                      # unit tests (mock paper builder)
npm run build && npm run e2e  # Playwright at 360x740, 390x844, 1280x800; screenshots go to shots/
npm run e2e -- --quick        # 360x740 only
```

The first time, install the browser with `npx playwright install chromium`.

## Deploy (GitHub Pages)

1. Create a GitHub repository and push the `main` branch.
2. In the repository, open **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**.
3. Every push to `main` runs `.github/workflows/deploy.yml`, which runs the tests and the build, then publishes `dist/`.

The app uses a relative base and hash routes, so it works under any `/<repo>/` path.

## Never publish `/sources`

`/sources` (textbook pages, notes, paper photos) is listed in `.gitignore` and must stay out of the repository. All content in the app is written in our own words.
