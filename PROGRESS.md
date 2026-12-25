# PROGRESS — SE Exam Reels (24IS52)

A new session should read this file first, then `README.md`, `REVIEW.md`, `COVERAGE.md`.

## Status

| Phase | What | Status |
|---|---|---|
| 1 | App shell, design system, navigation, content format, validation | done |
| 2 | Unit 1: content, 12 reel scenes, characters, mind map, practice, cheat sheet | built; voice audio for reel 1 only, **waiting for the user to approve the voice** before reels 2–12 are generated |
| 3 | Test, fix, deploy | e2e checks pass locally (see Log); Pages workflow written; **deploy waits for a GitHub repo** (no remote, no `gh` CLI here) |
| 4 | Units 2, 3, 4, 5 (deploy after each) | not started |
| 5 | Final polish, Lighthouse, full test | not started |

## SPEED MODE (2026-12-25, exam next morning) — replaces the plan above

User approved the reel 1 voice. No more questions; defaults are chosen and noted here.

| Step | What | Status |
|---|---|---|
| 1 | Units 2–5: every syllabus topic with exam points, hand-drawable diagram, trick, mistake; model answers for every CIE question + ≥5 likely per unit (cheat sheet uses these) | **done**: all 5 units live; 74 exam questions; all 16 CIE questions answered |
| 2 | 6–8 reels per unit (30–40 s) on key topics; scene = topic diagram built step by step (`scene: 'diagram'`); browser voice until audio exists | **done**: unit 1 = 12, unit 2 = 8, units 3–5 = 7 each |
| 3 | Audio batch: Unit 1 first, then units 2–5 | units 1 and 3 done; 4, 5, 2 generating, auto-pushed when each finishes |
| 4 | If time: quiz, mind maps, flashcards | **done**: every topic in every unit has 3 quiz + 3 flashcards; mind maps generated from content |

Format changes for speed mode: `reel` optional; `quiz`/`cards` may be empty (0 or 3) in units 2–5. Validator: `node scripts/validate.ts --unit N`; units 2–5 reels 28–44 s; diagram box labels must fit (≈6.2 px/char).
UI: reel buttons and empty sections hidden for topics without them. Skipped by request: mock tests, calculators, new UI, Lighthouse, full Playwright run.
**Live: https://aryanslk05.github.io/se_reels/** (repo aryanslk05/se_reels, Pages source = GitHub Actions; every push to main deploys).

## Decisions and defaults (chosen without asking)

- **/sources does not exist** in this folder. No unit notes, CIE photos or past papers were available.
  Content is written from Sommerville 10th edition knowledge. Doubtful items go in `REVIEW.md`.
  Only the questions listed in the brief are tagged "Asked in CIE" (paper: CIE 1 / CIE 2, no dates,
  because no paper scans were seen). Everything else is "Likely" or "Read once".
- One reel per syllabus topic (Unit 1 = 12 reels). This keeps "one idea per reel" and
  matches the 8–15 reels per unit range.
- Content files are plain TypeScript (`src/content/unitN.ts`). Node 24 runs `.ts` directly
  (type stripping), so validation, script export and tests need no extra tools.
- Custom service worker (`vite.config.ts` plugin writes `sw.js` with the precache list).
  No workbox. Audio is cached per unit only when the unit is opened or "Save unit offline" is tapped.
  The SW answers `Range` requests from the cache (needed for iPhone audio).
- Fonts: Bricolage Grotesque (display, variable) + Atkinson Hyperlegible (body), copied to
  `src/assets/fonts` (OFL). Icons: lucide-preact only.
- Unit colours: U1 saffron `#F5A524`, U2 teal `#2EC4A5`, U3 blue `#4D8DFF`, U4 coral `#FF6B57`, U5 lime `#A3D44B`.
- `EXAM_DATE` lives in `src/config.ts`; empty = countdown hidden.
- Audio is generated locally with `npm run audio` and committed to `public/audio/uN/`. CI only builds.
  Until a reel's audio exists, the player uses estimated timings + browser voice fallback, and captions still work.
- Desktop (≥1024px): left rail instead of bottom nav; reel in a phone frame with exam points beside it.

## Plan (phase order)

1. Shell: Vite + Preact + TS, hash router, tokens.css, bottom nav, store (versioned localStorage), SW, manifest.
   Content types + syllabus list + `scripts/validate.ts` (fails build on any missing topic/field).
2. Unit 1: 12 topics of content, 12 reel scenes, characters, player (single audio element,
   word captions, mouth from loudness envelope), mind map, quiz, flashcards, written answers,
   CIE mock, cheat sheet, search, time planner.
   Audio: reel 1 first, user listens, then the rest.
3. Playwright run at 360x740, 390x844, 1280x800 + screenshots; fix; push to GitHub; Pages workflow.
4. Unit 2 → 5, same checklist each (content, scenes, audio, COVERAGE.md, deploy).
   Unit 5 adds numericals: COCOMO, critical path, Gantt, with calculators and unit tests.
5. Polish, Lighthouse (Perf 90+, A11y 95+), final full test.

## Per-unit checklist

- [ ] content file passes `npm run validate`
- [ ] scenes for every topic (`src/reel/scenes/uN.tsx`)
- [ ] audio generated (`npm run audio -- --unit N`) and listened to
- [ ] COVERAGE.md section written
- [ ] unit enabled in `src/content/units.ts` (`ready: true`)
- [ ] e2e + screenshots checked
- [ ] committed and deployed

## Log

- 2026-12-25: Phase 1 + Unit 1 built. Reel 1 audio generated for approval.

- 2026-12-25: Phases 1–2 built. Validation, typecheck, unit tests and build pass. First-load JS is 22.6 KB gzipped.
- 2026-12-25: e2e fixes. The service worker never registered: `__SHELL__` was replaced only in the comment, so it now uses replaceAll. Offline lazy chunks missed the cache (`Vary: Origin`), so it now uses ignoreVary. On phones the mind map is an indented tree. Time chips sit on one row.
- Next: user listens to `public/audio/u1/r01.mp3`; then `npm run audio -- --unit 1` and the pronunciation check; create a GitHub repo, push, and enable Pages (GitHub Actions); then Unit 2.

