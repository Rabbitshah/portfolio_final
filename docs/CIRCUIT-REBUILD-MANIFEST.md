# Circuit rebuild manifest

Run: `circuit-clear`, 2026-11-29. Scope: Steps 1 to 3 (backup, audit, clear). The new design is not built.

Branch: `feat/circuit-rebuild`. Backup tag: `backup/pre-circuit` (`768cc25`, same as `main`). Nothing pushed, no pull request.

## Commits

| Commit      | Message                                     |
| ----------- | ------------------------------------------- |
| `70105c8`   | docs: update 3D plan to v2.3                |
| `d066426`   | chore: clear old design                     |
| `5772cd7`   | test: keep the h1 check with JavaScript off |
| (this file) | docs: add circuit rebuild manifest          |

## Created

| Full path                                                                    | Why         |
| ---------------------------------------------------------------------------- | ----------- |
| `/Users/playmaker/Projects/portfolio_final/docs/CIRCUIT-REBUILD-MANIFEST.md` | This record |

Outside the repo (loop records, not committed): `/Users/playmaker/.claude/loop-state/portfolio_final/circuit-clear.md`, `/Users/playmaker/.claude/loop-state/portfolio_final/circuit-clear.test.log`, `/Users/playmaker/.claude/loop-state/portfolio_final/circuit-clear.bundle.md`, and the approved plan `/Users/playmaker/.claude/plans/rippling-squishing-rivest.md`.

## Changed (6)

| Full path                                                             | Why                                                                             |
| --------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| `/Users/playmaker/Projects/portfolio_final/docs/PLAN-3D-v2.md`        | Replaced v2 with your v2.3 plan                                                 |
| `/Users/playmaker/Projects/portfolio_final/src/app/layout.tsx`        | Dropped StatusBar, Footer, CursorRing and the marquee JS flag                   |
| `/Users/playmaker/Projects/portfolio_final/src/app/page.tsx`          | Placeholder: one h1 plus the contact form, JSON-LD kept                         |
| `/Users/playmaker/Projects/portfolio_final/tests/e2e/console.spec.ts` | Removed the mobile-menu/theme test and the cursor-ring test                     |
| `/Users/playmaker/Projects/portfolio_final/tests/e2e/contact.spec.ts` | Removed the fixed-bar focus test (2 cases)                                      |
| `/Users/playmaker/Projects/portfolio_final/tests/e2e/home.spec.ts`    | Kept overflow, 44 px, 11.5 px, axe and h1-without-JS; removed old-content tests |

## Deleted (53)

All are recoverable from the tag, for example `git checkout backup/pre-circuit -- <path>`.

| Full path                                                                                    | Why                                |
| -------------------------------------------------------------------------------------------- | ---------------------------------- |
| `/Users/playmaker/Projects/portfolio_final/src/components/interactive/Clock.tsx`             | Old widget                         |
| `/Users/playmaker/Projects/portfolio_final/src/components/interactive/CopyEmail.tsx`         | Old widget                         |
| `/Users/playmaker/Projects/portfolio_final/src/components/interactive/CursorRing.tsx`        | Old cursor that hid the native one |
| `/Users/playmaker/Projects/portfolio_final/src/components/interactive/MarqueePause.tsx`      | Old widget                         |
| `/Users/playmaker/Projects/portfolio_final/src/components/interactive/MobileMenu.tsx`        | Old widget                         |
| `/Users/playmaker/Projects/portfolio_final/src/components/interactive/NowPlaying.tsx`        | Old widget                         |
| `/Users/playmaker/Projects/portfolio_final/src/components/primitives/BarPill.tsx`            | Old building block                 |
| `/Users/playmaker/Projects/portfolio_final/src/components/primitives/Card.tsx`               | Old building block                 |
| `/Users/playmaker/Projects/portfolio_final/src/components/primitives/Chip.tsx`               | Old building block                 |
| `/Users/playmaker/Projects/portfolio_final/src/components/primitives/Container.tsx`          | Old building block                 |
| `/Users/playmaker/Projects/portfolio_final/src/components/primitives/CountUp.tsx`            | Old building block                 |
| `/Users/playmaker/Projects/portfolio_final/src/components/primitives/Marquee.tsx`            | Old building block                 |
| `/Users/playmaker/Projects/portfolio_final/src/components/primitives/Reveal.tsx`             | Old building block                 |
| `/Users/playmaker/Projects/portfolio_final/src/components/primitives/Section.tsx`            | Old building block                 |
| `/Users/playmaker/Projects/portfolio_final/src/components/primitives/TrafficLights.tsx`      | Old building block                 |
| `/Users/playmaker/Projects/portfolio_final/src/components/primitives/Window.tsx`             | Old building block                 |
| `/Users/playmaker/Projects/portfolio_final/src/components/sections/About.tsx`                | Old section                        |
| `/Users/playmaker/Projects/portfolio_final/src/components/sections/Brand.tsx`                | Old section                        |
| `/Users/playmaker/Projects/portfolio_final/src/components/sections/Contact.tsx`              | Old section                        |
| `/Users/playmaker/Projects/portfolio_final/src/components/sections/Cube.tsx`                 | Old section                        |
| `/Users/playmaker/Projects/portfolio_final/src/components/sections/Experience.tsx`           | Old section                        |
| `/Users/playmaker/Projects/portfolio_final/src/components/sections/Faq.tsx`                  | Old section                        |
| `/Users/playmaker/Projects/portfolio_final/src/components/sections/Footer.tsx`               | Old section                        |
| `/Users/playmaker/Projects/portfolio_final/src/components/sections/Hero.tsx`                 | Old section                        |
| `/Users/playmaker/Projects/portfolio_final/src/components/sections/Highlights.tsx`           | Old section                        |
| `/Users/playmaker/Projects/portfolio_final/src/components/sections/Log.tsx`                  | Old section                        |
| `/Users/playmaker/Projects/portfolio_final/src/components/sections/ProjectWindow.tsx`        | Old section                        |
| `/Users/playmaker/Projects/portfolio_final/src/components/sections/Research.tsx`             | Old section                        |
| `/Users/playmaker/Projects/portfolio_final/src/components/sections/StatusBar.tsx`            | Old section                        |
| `/Users/playmaker/Projects/portfolio_final/src/components/sections/Work.tsx`                 | Old section                        |
| `/Users/playmaker/Projects/portfolio_final/src/components/sections/visuals/BarsVisual.tsx`   | Old project visual                 |
| `/Users/playmaker/Projects/portfolio_final/src/components/sections/visuals/ChatVisual.tsx`   | Old project visual                 |
| `/Users/playmaker/Projects/portfolio_final/src/components/sections/visuals/LessonVisual.tsx` | Old project visual                 |
| `/Users/playmaker/Projects/portfolio_final/src/components/sections/visuals/ResumeVisual.tsx` | Old project visual                 |
| `/Users/playmaker/Projects/portfolio_final/src/components/sections/visuals/RowsVisual.tsx`   | Old project visual                 |
| `/Users/playmaker/Projects/portfolio_final/src/hooks/useClock.ts`                            | Only the deleted Clock used it     |
| `/Users/playmaker/Projects/portfolio_final/src/lib/jsFlag.ts`                                | Only gated the old marquee CSS     |
| `/Users/playmaker/Projects/portfolio_final/tests/e2e/cursor.spec.ts`                         | Tested only deleted UI             |
| `/Users/playmaker/Projects/portfolio_final/tests/e2e/fixtures/hero-layout-baseline.json`     | Fixture of a deleted test          |
| `/Users/playmaker/Projects/portfolio_final/tests/e2e/lights-out.spec.ts`                     | Tested only deleted UI             |
| `/Users/playmaker/Projects/portfolio_final/tests/e2e/marquee-static.spec.ts`                 | Tested only deleted UI             |
| `/Users/playmaker/Projects/portfolio_final/tests/e2e/marquee.spec.ts`                        | Tested only deleted UI             |
| `/Users/playmaker/Projects/portfolio_final/tests/e2e/mobile-fixes.spec.ts`                   | Tested only deleted UI             |
| `/Users/playmaker/Projects/portfolio_final/tests/e2e/motion.spec.ts`                         | Tested only deleted UI             |
| `/Users/playmaker/Projects/portfolio_final/tests/e2e/now-playing.spec.ts`                    | Tested only deleted UI             |
| `/Users/playmaker/Projects/portfolio_final/tests/unit/about.test.tsx`                        | Tested only deleted UI             |
| `/Users/playmaker/Projects/portfolio_final/tests/unit/cursor-ring.test.tsx`                  | Tested only deleted UI             |
| `/Users/playmaker/Projects/portfolio_final/tests/unit/hero.test.tsx`                         | Tested only deleted UI             |
| `/Users/playmaker/Projects/portfolio_final/tests/unit/marquee-pause.test.tsx`                | Tested only deleted UI             |
| `/Users/playmaker/Projects/portfolio_final/tests/unit/mobile-menu.test.tsx`                  | Tested only deleted UI             |
| `/Users/playmaker/Projects/portfolio_final/tests/unit/reduced-motion.test.tsx`               | Tested only deleted UI             |
| `/Users/playmaker/Projects/portfolio_final/tests/unit/reveal-countup.test.tsx`               | Tested only deleted UI             |
| `/Users/playmaker/Projects/portfolio_final/tests/unit/status-bar-extras.test.tsx`            | Tested only deleted UI             |

## Commands and results

Node 24.22.3, pnpm 11.21.0. Final run, after the last code change:

| Command                                | Result                    |
| -------------------------------------- | ------------------------- |
| `pnpm typecheck`                       | PASS                      |
| `pnpm lint`                            | PASS                      |
| `pnpm test`                            | PASS, 16 files, 105 tests |
| `pnpm build`                           | PASS, all routes static   |
| `pnpm check:encoding`                  | PASS, 120 files           |
| `pnpm test:e2e`                        | PASS, 67 of 67            |
| `pnpm exec prettier --check src tests` | PASS                      |

Other results:

| Check                                                          | Result                                                                                                                                                                                          |
| -------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| First `pnpm test:e2e` run                                      | FAIL, 63 of 66: Playwright's browser was not installed. Fixed by installing it into a temporary folder (`PLAYWRIGHT_BROWSERS_PATH`). No code change                                             |
| `pnpm format:check` (whole repo)                               | FAIL, 21 files, none in `src/` or `tests/`. Includes `docs/PLAN-3D-v2.md`, `docs/PLAN-3D.md` and `.mcp.json`, which also fail at the backup tag, and ignored `graphify-out/` files. Not changed |
| First-load JS for `/`                                          | 136 KB gzipped, baseline 158.1 KB. `bundle-budget.json` not updated                                                                                                                             |
| Browser check, production build, 1440 px dark and 390 px light | One h1, 8 form controls, no horizontal scroll, native cursor, validation errors show, no console errors or failed requests. Fake contact services; nothing sent                                 |
| `gitleaks git` on the branch commits                           | No leaks                                                                                                                                                                                        |
| `osv-scanner scan source -r .`                                 | 38 known vulnerabilities in 9 packages (3 critical, 10 high, 24 medium, 1 low). Pre-existing: no dependency changed                                                                             |
| Cold review (gemini-4-hydrogen-high, read-only)                | 6 findings. 1 fixed (h1 check without JavaScript). 5 are unused leftovers kept on purpose, listed below                                                                                         |

Vulnerable packages (highest score): next 9.5 (17 advisories), sharp 8.9, source-map-js 8.7, zod 8.2, vite 7.5, undici 7.5, minimatch 6.9, @vitest/mocker 5.9, esbuild 5.3.

## Unused leftovers (kept on purpose)

- `/Users/playmaker/Projects/portfolio_final/src/app/globals.css`: still holds the old tokens and CSS for deleted parts. Replace in Phase 2.
- `/Users/playmaker/Projects/portfolio_final/src/components/interactive/ThemeToggle.tsx`: not shown anywhere until the new navigation exists.
- `/Users/playmaker/Projects/portfolio_final/package.json`: `motion` and `radix-ui` have no importer now. The plan keeps both.
- `/Users/playmaker/Projects/portfolio_final/src/lib/format.ts`, `/Users/playmaker/Projects/portfolio_final/src/lib/stats.ts`, parts of `/Users/playmaker/Projects/portfolio_final/src/lib/headline.ts`: only tests call them.
- `/Users/playmaker/Projects/portfolio_final/src/app/opengraph-image.tsx`, `/Users/playmaker/Projects/portfolio_final/src/app/icon.svg`, `/Users/playmaker/Projects/portfolio_final/src/app/apple-icon.png`: old colours.

## Coverage removed (bring back with the new navigation)

- A fixed bar must not hide the focused form field (WCAG 2.4.11).
- A fixed bar must not overlap the h1.
- Mobile menu focus trap, Escape and scroll lock.

## TODO(content)

`pnpm content:check`: 27 markers in 11 files under `/Users/playmaker/Projects/portfolio_final/content/`.

| File              | Markers |
| ----------------- | ------- |
| certifications.ts | 1       |
| contact.ts        | 2       |
| experience.ts     | 4       |
| faq.ts            | 3       |
| highlights.ts     | 1       |
| log.ts            | 1       |
| notes.ts          | 1       |
| papers.ts         | 5       |
| projects.ts       | 5       |
| site.ts           | 2       |
| skills.ts         | 2       |

The placeholder page adds no new facts. One new accessible label, "Contact", names the form section.

Content also does not yet match plan section 3 (for example, the 2D shooter is still referenced). That is Phase 1.

## Blocked on the owner

Plan section 13 lists the open items: tagline and intro copy, paper link and figures, screenshots and project links, resume PDF, component approvals, videos, fonts, leaderboard, circuit layouts, NexGen and graduation dates, contact env keys, Praverse wording approval, Classic view, default look, work gallery fly-to.

Decided on 2026-11-29: the footer follows plan section 14 (three columns, pit-lane finale, pixel trail), not the older Footer board. It is Phase 7.

## Plan phases

| Phase                                     | State                                                                                                 |
| ----------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| Pre-work: backup, audit, clear old design | Done                                                                                                  |
| 0 Machine setup                           | Partly done: install and tests work on Node 24. Bundle test not suspended, no `TODO(bundle)` note yet |
| 1 Content refresh                         | Next                                                                                                  |
| 2 Tokens, themes, fonts, cursor           | Next. The native cursor is already back because the old ring was deleted                              |
| 3 3D foundation                           | Next                                                                                                  |
| 4 Preloader, hero, Classic view           | Next                                                                                                  |
| 5 to 12                                   | Not started                                                                                           |

The next session's Step 4 covers up to the hero, navigation and footer shell. The full footer stays in Phase 7.
