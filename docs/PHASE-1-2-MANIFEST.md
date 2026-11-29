# Phases 1 and 2 manifest

Date: 2026-11-29. Branch: `feat/circuit-rebuild`, from `eb4712c`. Nothing pushed or merged. `main` is `768cc25`.

## Commits

| Commit      | Message                                          |
| ----------- | ------------------------------------------------ |
| `97bc196`   | feat: refresh content to plan v2.3               |
| `69d48a5`   | feat: add Pit Lane tokens, themes and fonts      |
| `5e7b6ad`   | style: format Button                             |
| `aa5934b`   | feat: recolour share images and icons            |
| `1744f4b`   | test: cover themes, contrast and 390 px          |
| `61c4022`   | test: check the focus ring colour in both themes |
| `e18770a`   | style: keep the name on one line on phones       |
| (this file) | docs: add phase 1-2 manifest                     |

## Files

| Change  | Full path                                                                              | Why                                                                                                              |
| ------- | -------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| Changed | `/Users/playmaker/Projects/portfolio_final/content/experience.ts`                      | Praverse entry is role only: no summary, no bullets, short company name                                          |
| Changed | `/Users/playmaker/Projects/portfolio_final/content/faq.ts`                             | Praverse answer cut to role and start date                                                                       |
| Changed | `/Users/playmaker/Projects/portfolio_final/content/papers.ts`                          | NEAT result figures removed                                                                                      |
| Changed | `/Users/playmaker/Projects/portfolio_final/content/projects.ts`                        | Six shown projects; Study Tracker and MindCraft hidden; both 2D game entries removed; `inDevelopment` list added |
| Changed | `/Users/playmaker/Projects/portfolio_final/content/site.ts`                            | Draft tagline from the plan, availability "say hi", TODOs on tagline, intro and about                            |
| Changed | `/Users/playmaker/Projects/portfolio_final/package.json`                               | Added @fontsource/space-grotesk 5.3.0; removed hanken-grotesk and instrument-serif                               |
| Changed | `/Users/playmaker/Projects/portfolio_final/pnpm-lock.yaml`                             | Lockfile for the package change                                                                                  |
| Deleted | `/Users/playmaker/Projects/portfolio_final/public/assets/shooter.png`                  | Only the removed shooter entry used it                                                                           |
| Changed | `/Users/playmaker/Projects/portfolio_final/src/app/apple-icon.png`                     | Rendered from the new icon                                                                                       |
| Changed | `/Users/playmaker/Projects/portfolio_final/src/app/globals.css`                        | Rewritten: Pit Lane Day and Night tokens, 2 px focus ring; old and custom-cursor CSS removed                     |
| Changed | `/Users/playmaker/Projects/portfolio_final/src/app/icon.svg`                           | Orange tile, dark letters                                                                                        |
| Changed | `/Users/playmaker/Projects/portfolio_final/src/app/layout.tsx`                         | Space Grotesk and JetBrains Mono through next/font                                                               |
| Changed | `/Users/playmaker/Projects/portfolio_final/src/app/opengraph-image.tsx`                | Day colours, Space Grotesk, orange bar                                                                           |
| Changed | `/Users/playmaker/Projects/portfolio_final/src/app/page.tsx`                           | Theme toggle and one thin rule; name fits one line on phones                                                     |
| Changed | `/Users/playmaker/Projects/portfolio_final/src/components/interactive/ContactForm.tsx` | 6 px corners; mono labels                                                                                        |
| Changed | `/Users/playmaker/Projects/portfolio_final/src/components/primitives/Button.tsx`       | 6 px corners; hover adds a dark border and keeps the dark label on orange                                        |
| Changed | `/Users/playmaker/Projects/portfolio_final/src/lib/content/index.ts`                   | Exports `inDevelopment`                                                                                          |
| Changed | `/Users/playmaker/Projects/portfolio_final/src/lib/content/schemas.ts`                 | Validates `inDevelopment`                                                                                        |
| Deleted | `/Users/playmaker/Projects/portfolio_final/src/lib/headline.ts`                        | Only styled words of the old headline                                                                            |
| Created | `/Users/playmaker/Projects/portfolio_final/tests/e2e/theme.spec.ts`                    | Toggle persists, focus ring colour, 390 px, axe, native cursor                                                   |
| Changed | `/Users/playmaker/Projects/portfolio_final/tests/unit/content-privacy.test.ts`         | Also blocks MediStaff, phone numbers, 97% and 48 h                                                               |
| Changed | `/Users/playmaker/Projects/portfolio_final/tests/unit/content-schemas.test.ts`         | Expects the six projects and three in-development names                                                          |
| Changed | `/Users/playmaker/Projects/portfolio_final/tests/unit/seo.test.ts`                     | Removed tests of the deleted headline helpers                                                                    |
| Created | `/Users/playmaker/Projects/portfolio_final/tests/unit/theme-tokens.test.ts`            | Plan colours and computed contrast for both themes                                                               |
| Created | `/Users/playmaker/Projects/portfolio_final/docs/PHASE-1-2-MANIFEST.md`                 | This record                                                                                                      |

Also changed, git-ignored: `/Users/playmaker/Projects/portfolio_final/handoff.md` (session handoff).

Local only (git-ignored): `/Users/playmaker/Projects/portfolio_final/.claude-review/2026-11-29-phase-1-2/` with the checks, screenshots and `review.zip`.

## Commands and results

Node 24.22.3, pnpm 11.21.0. Final run, after the last code change:

| Command                                                                     | Result                                       |
| --------------------------------------------------------------------------- | -------------------------------------------- |
| `pnpm typecheck`                                                            | PASS                                         |
| `pnpm lint`                                                                 | PASS                                         |
| `pnpm test`                                                                 | PASS, 17 files, 153 tests                    |
| `pnpm build`                                                                | PASS, all routes static                      |
| `pnpm check:encoding`                                                       | PASS, 121 files                              |
| `pnpm test:e2e`                                                             | PASS, 72 of 72 (includes axe in both themes) |
| `pnpm content:check`                                                        | PASS (report mode), 32 markers               |
| `prettier --check` on changed files                                         | PASS                                         |
| axe at 390, 768, 1440 px, both themes, empty and error states               | No violations                                |
| Built page HTML searched for MediStaff, PraverseAI, 97%, 48 h, +91, shooter | No hits                                      |
| Planted bad content against the privacy test                                | Test failed as it should, content restored   |
| Planted orange as light-mode text colour against the token test             | 6 tests failed as they should, file restored |
| First-load JS for `/`                                                       | 136.4 KB gzipped, baseline 158.1 KB          |

Failed during the work and fixed:

- axe caught the main button mid-fade on hover (contrast 1.6:1). The hover no longer swaps colours.
- Prettier flagged `Button.tsx` after that fix. Formatted in a separate commit.
- The name wrapped to two lines at 390 px. Smaller size on phones.

## TODO(content): 32 markers

| File                                                                  | Line | What is needed                                                                                                                                  |
| --------------------------------------------------------------------- | ---- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| `/Users/playmaker/Projects/portfolio_final/content/certifications.ts` | 43   | add the issue date (YYYY-MM).                                                                                                                   |
| `/Users/playmaker/Projects/portfolio_final/content/contact.ts`        | 1    | all wording in this file is a draft written for Phase 4. Review it.                                                                             |
| `/Users/playmaker/Projects/portfolio_final/content/contact.ts`        | 10   | decide how long messages are kept and say it here (no deletion job exists yet).                                                                 |
| `/Users/playmaker/Projects/portfolio_final/content/experience.ts`     | 29   | confirm the role wording with the employer.                                                                                                     |
| `/Users/playmaker/Projects/portfolio_final/content/experience.ts`     | 40   | one resume says "Present", the other says Jul 2026. Confirm the real end date.                                                                  |
| `/Users/playmaker/Projects/portfolio_final/content/experience.ts`     | 57   | the old site said "ReactJS and Tailwind CSS"; your resume and projects file say Next.js + TypeScript. Confirm.                                  |
| `/Users/playmaker/Projects/portfolio_final/content/experience.ts`     | 86   | the old site said "over 2500 participants" for registration; the resume says 2,500+ students across 15+ events. Same claim, confirm wording.    |
| `/Users/playmaker/Projects/portfolio_final/content/faq.ts`            | 2    | drafted; review every claim. Copied from reference/portfolio-template.html.                                                                     |
| `/Users/playmaker/Projects/portfolio_final/content/faq.ts`            | 12   | confirm wording with employer                                                                                                                   |
| `/Users/playmaker/Projects/portfolio_final/content/faq.ts`            | 18   | confirm wording with employer                                                                                                                   |
| `/Users/playmaker/Projects/portfolio_final/content/highlights.ts`     | 2    | drafted; review every claim. Copied from reference/portfolio-template.html.                                                                     |
| `/Users/playmaker/Projects/portfolio_final/content/log.ts`            | 2    | drafted; review every claim. Copied from reference/portfolio-template.html.                                                                     |
| `/Users/playmaker/Projects/portfolio_final/content/notes.ts`          | 2    | drafted; review every claim. Copied from reference/portfolio-template.html.                                                                     |
| `/Users/playmaker/Projects/portfolio_final/content/papers.ts`         | 3    | before launch, open each paper and confirm the title, author order, venue name and every number below.                                          |
| `/Users/playmaker/Projects/portfolio_final/content/papers.ts`         | 31   | result figures stay out until checked against the paper itself.                                                                                 |
| `/Users/playmaker/Projects/portfolio_final/content/papers.ts`         | 32   | add the IEEE Xplore URL or DOI. Do not guess it.                                                                                                |
| `/Users/playmaker/Projects/portfolio_final/content/papers.ts`         | 46   | confirm both figures against the paper. The pilot had only 10 users.                                                                            |
| `/Users/playmaker/Projects/portfolio_final/content/papers.ts`         | 52   | Paper ID from your resume: IJCRT2512468. open the DOI once to confirm it resolves.                                                              |
| `/Users/playmaker/Projects/portfolio_final/content/projects.ts`       | 38   | the old site called this "EcoTracker" (Next.js, Node, PostgreSQL, AWS). Your resume says Django, DRF, Celery, Redis, React, TypeScript, Docker. |
| `/Users/playmaker/Projects/portfolio_final/content/projects.ts`       | 68   | add live and code URLs when they exist.                                                                                                         |
| `/Users/playmaker/Projects/portfolio_final/content/projects.ts`       | 124  | confirm both figures against the paper. The sample is only 10 users, so keep the note.                                                          |
| `/Users/playmaker/Projects/portfolio_final/content/projects.ts`       | 219  | the old file listed Kubernetes. Your resume does not. Add it back to `stack` only if you actually used it.                                      |
| `/Users/playmaker/Projects/portfolio_final/content/projects.ts`       | 265  | Tutorly needs a one-line description, stack and links.                                                                                          |
| `/Users/playmaker/Projects/portfolio_final/content/projects.ts`       | 267  | SpendWise needs a one-line description, stack and links.                                                                                        |
| `/Users/playmaker/Projects/portfolio_final/content/projects.ts`       | 269  | Course Tracker needs a one-line description, stack and links.                                                                                   |
| `/Users/playmaker/Projects/portfolio_final/content/site.ts`           | 48   | draft tagline from plan v2.3 section 3. Confirm or rewrite.                                                                                     |
| `/Users/playmaker/Projects/portfolio_final/content/site.ts`           | 51   | intro must tie to cars, sports and technology (plan section 3). Rewrite.                                                                        |
| `/Users/playmaker/Projects/portfolio_final/content/site.ts`           | 55   | about text must tie to cars, sports and technology (plan section 3). Rewrite.                                                                   |
| `/Users/playmaker/Projects/portfolio_final/content/site.ts`           | 78   | replace with "/resume.pdf" once the PDF is in public/. Google Drive link is temporary.                                                          |
| `/Users/playmaker/Projects/portfolio_final/content/site.ts`           | 109  | confirm the venue name "ICSCDS-2025" against the IEEE paper.                                                                                    |
| `/Users/playmaker/Projects/portfolio_final/content/skills.ts`         | 10   | only keep an item if you can answer a basic interview question about it.                                                                        |
| `/Users/playmaker/Projects/portfolio_final/content/skills.ts`         | 73   | Kubernetes appeared in the old Wanderlust entry only. Add it here if it is real.                                                                |

Also in code (not counted by `content:check`):

- `/Users/playmaker/Projects/portfolio_final/src/lib/seo.ts` line 4: TODO(content): do not add worksFor, employer names, the PraverseAI project or anything about
- `/Users/playmaker/Projects/portfolio_final/src/lib/theme.ts` line 5: TODO(phase-7): this inline script needs a nonce or hash once the CSP is added (PLAN §12).

## Notes

- The in-development projects are data only. Their muted cards belong to the Work gallery (Phase 5).
- The repo never had Syne or Inter. Space Grotesk replaced Hanken Grotesk and Instrument Serif.
- The "2D Shooter" certificate and the "Game development" skill group remain. Remove them if you want no trace of the game.
- ProFolio's pilot figures (80%+, +30%) remain, with their TODO.
- The intro still opens with "Recent CS graduate" and does not yet mention cars or sports.
- The `#D9D5CC` and `#2A2E37` lines are decoration only (about 1.3:1). The theme button's border is faint; its icon carries the contrast.

## Unverified

- Real phones, tablets and other browsers (only headless Chromium was used).
- CI. `pnpm format:check` on the whole repo failed in the previous run on files outside this change, and CI runs it.
- The share image on real social sites.
- With JavaScript off the theme button shows but does nothing (behaviour kept from before).
- Trademark and font licence review (`@fontsource/space-grotesk` declares OFL-1.1).
- Known vulnerable packages from the previous run (`next` and others) are not fixed.
- No second-model review of this diff.
