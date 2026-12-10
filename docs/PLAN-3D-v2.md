# PLAN-3D-v2.md — Maanav Shah portfolio, 3D rebuild

Status: DRAFT v2.4c (2026-12-10). Awaiting owner approval. Nothing below is built in the repo yet.
Supersedes: PLAN.md (goals, non-goals, Phase 3 order, bundle budget) and docs/PLAN-3D.md (v1 draft, kept untouched).
Still valid from PLAN.md: contact backend, content layer, SEO, tests, env handling, accessibility rules in CLAUDE.md.
Mockup: "Portfolio 3D Mockup" design canvas (boards listed in section 11).

## Changelog
- v2.4 (2026-12-09): choreography layer (card-to-page open, ticket tear, returning-visitor memory, honest form fallback) moved ahead of the Drive game; Drive finish screen becomes a ticket; visible "Just read" button; project panels numbered as Turns; key-summoned Drive hint; Must / Later / Cut list (section 17); references frozen until Phase 3 ships. Sources: truth.maison and the Awwwards portfolio list (sections 9 and 16). Phases renumbered from 8 up.
- v2.4a (2026-12-10): card-to-page animation now shared by the gallery fly-to (one merged move) and the Drive finish ticket; gallery panels come forward on hover (section 16, risks).
- v2.4b (2026-12-10): hero gets a hanging ID tag that crashes into the headline and swaps it for the "I build" line (section 16). Added after the reference freeze; sits inside Phase 4 hero scope, not as a new phase.
- v2.4c (2026-12-10): project exploded view (layers pulled apart, each labelled with its real tech, plus a "trace a question" walk-through). Drawn from facts in the Jarvis repo (commit d378f7c). Goes to Later, with blockers (section 16, 17).
- v2.3 (2026-11-19): Omnya Lab stadium method applied to the Work gallery ("pick your seat" fly-to); Notion template list reviewed (section 15).
- v2.2 (2026-11-19): clean editorial direction and three-column footer with a pit-lane finale, inspired by aswinpanengal.me (section 14).
- v2.1 (2026-11-19): Pit Lane palette and Day/Night themes; Classic view; filter tabs; GitHub-style pixel trail footer; Drive mode game with tracks, crash rule and leaderboard; WASD project gallery with mobile scroll; cursor fix; inspiration sources; phases and owner checklist updated.
- v2 (2026-10-26): first 3D plan ("The Circuit").

## 1. Decisions made by the owner
| Topic | Decision | Date |
|---|---|---|
| Direction | Real 3D, scroll-driven, agency-level. Inspiration: Bruno Simon, Awwwards agency sites, heyclicky.com. | 2026-10-26 |
| Old plan | Ignored. "No heavy WebGL" is dropped. | 2026-10-26 |
| Bundle budget | Ignored for now. Keep recording the number. Do not delete bundle-budget.json. | 2026-10-26 |
| Content | Use latest memory (section 3). | 2026-10-26 |
| Palette | Pit Lane (section 4) applied in the mockup. | 2026-11-15 |
| Hero game | Add a Drive mode game: WASD, real-feeling race tracks, crash into wall = game over, high scores in the browser, name entry, leaderboard on the finish screen. | 2026-11-19 |
| Project gallery | Desktop: move between projects with WASD. Mobile: plain scroll. | 2026-11-19 |
| Footer | GitHub-homepage-style pixel trail under the mouse. | 2026-11-19 |
| Clean look + footer | Take the clean look and the footer structure from aswinpanengal.me (section 14). | 2026-11-19 |
| Choreography layer | Add card-to-page open transition, ticket-tear CTA, returning-visitor memory and honest form fallback (section 16). Build it before the Drive game. | 2026-12-09 |
| Drive mode finish | Ticket card, not a popup. Matches the contact CTA. | 2026-12-09 |
| Mockup | Add boards for the open transition and the ticket tear (section 11). | 2026-12-09 |
| Hero ID tag | Requested: a hanging ID card in the hero that crashes into the headline and reveals the "I build" line (section 16). Built inside Phase 4 hero scope. | 2026-12-10 |

## 2. Concept: "The Circuit"
You scroll along a stylized low-poly race track. Each section is a stop. All text is real HTML on top of one fixed canvas.
- Why it is true to Maanav: cars, sports, tech; the NEAT paper is a car learning a track.
- Scroll mode (default): camera rides a path. Works for recruiters and phones.
- Drive mode (opt-in): a separate playable game opened from the hero (section 6). It never blocks the hero content.
- Classic view: a plain, no-3D, no-animation page with the same content, linked from the nav. For recruiters and slow devices. Idea from uxabhi.com.

| # | Chapter | Scene | Interaction |
|---|---|---|---|
| 0 | Preloader | Wireframe car assembles, "MS" | Skippable, under 2 s |
| 1 | Hero / Garage | Car on a track, tech shards float, scene tilts with pointer | Rolling-text nav, "See projects", visible "Just read →" button (opens Classic view), Drive mode button (only once the game ships), Day/Night switch |
| 2 | About / Pit wall | Camera pulls back, notes screen | Car viewer (drag) |
| 3 | Work / Gallery straight | Project panels stand beside the road, numbered Turn 01 to 06; in-development projects in "the pits" | Filter tabs; WASD to move between panels; Enter opens a window card (section 7) |
| 4 | Research / Test track | NEAT generations: ghost cars crash, then finish a lap; small neural network | Replay generations slider |
| 5 | Experience / Checkpoints | Gates | Sticky card stack |
| 6 | Skills / Tool wall | Tech orbit | Draggable "sponsor sticker" skill decals, also listed as plain HTML |
| 7 | Contact / Finish line | Finish gate, kerb stripe, car peeking over the line | Pixel trail grid (section 8), socials, contact form (existing backend) |

## 3. Content, updated from recent memory
| Item | Decision |
|---|---|
| Current role | Software Development Engineer, Praverse Tech, since July 2026. Role only. No Praverse projects. Already in content/experience.ts (wording needs employer OK). |
| NexGen | Web Developer Intern, then Software Development Intern (Robotics & Intelligent Systems). Repo says ended 2026-07. Owner to confirm. |
| Projects shown | Sustainability Tracker, AI Mental Health Chatbot, Wanderlust (live), NexGen Pharma Website (live), ProFolio, AI Society Website. |
| In development | Tutorly, SpendWise, Course Tracker. Muted cards. Not yet in content/projects.ts. |
| Never shown | MediStaff HMS. Any Praverse project. Phone number. |
| Removed | 2D Platformer (unfinished). |
| Availability | "say hi" only. No job-seeking copy. |
| Videos | Earlier decision: none. Conflicts with the heyclicky-style hover video request. OPEN (section 12). |
| Tagline (draft) | "I build full-stack products that are fast, intelligent, and production-ready." Owner to confirm. |
| Intro copy | Must tie to cars, sports and technology. Mockup copy is a draft. |
| Research metrics | Do NOT publish 97% / 8 h vs 48 h until checked against the paper. |
| Filter counts | Mockup tab counts (Web 3, AI 1, Full-stack 2) are guesses. Set from content/projects.ts categories. |

## 4. Look: "Pit Lane" palette
Graphite + signal orange + telemetry cyan. Chosen because motorsport sites use warm reds and oranges, the orange passes AA as text on dark, and cyan gives the NEAT research its own "live telemetry" identity. The violet/amber mockup palette and the old green "Understory" palette are retired.

| Token | Night (dark) | Day (light) |
|---|---|---|
| bg | #0B0C0F | #F5F3EE |
| bg-2 | #111318 | #ECE9E2 |
| surface / card | #171A21 | #FFFFFF |
| ink | #F2F1EC | #111317 |
| muted | #A3A7B0 | #5A5F69 |
| line | #2A2E37 | #D9D5CC |
| accent (fills, glow) | #FF5A1F | #FF5A1F (fills only, dark label) |
| accent-text / focus ring | #FF7A45 | #B83A0A |
| telemetry (secondary) | #38D4F0 | #08718A |
| success / warn / error | #3DD68C / #FFC247 / #FF5C6C | #1A7548 / #8A5A00 / #C42E3B |

Rules:
- Buttons: dark label (#0B0C0F) on orange (6.3:1). Never white on orange (3.1:1 fails).
- Light mode: never use #FF5A1F as text or as a focus ring (2.8:1 fails); use #B83A0A.
- Focus ring: 2 px accent-text, 2 px offset.
- Themes: Day and Night only (system default + toggle). Dawn and Dusk exist only as lighting moods inside the 3D scene per chapter (idea from uxabhi.com and Spyker Cars). Not extra full themes.
- 3D: asphalt #171A21, kerbs alternating #FF5A1F and #F2F1EC, car orange with cyan headlights, ghost/NEAT cars and sensor rays cyan.
- Contrast figures come from the research report (WCAG 2.x formula). Re-check with a tool once tokens are in code.

Type:
- Display: Syne (kept). Alternative under consideration: a condensed face (Anton-style) for a giant headline. OPEN.
- Body: Inter.
- Labels and numbers: proposal to swap JetBrains Mono for Geist Mono. OPEN.
- Text >= 11.5 px, tap targets >= 44 px, visible focus rings, prefers-reduced-motion respected.

## 5. Tech
Keep: Next.js App Router, React 19, TypeScript strict, Tailwind 4, Motion, Radix, Zod, Drizzle, Resend, Upstash.
Add: three, @react-three/fiber, @react-three/drei, lenis, gsap (+ScrollTrigger). Optional: @react-three/postprocessing.
Rules:
- Look up current stable versions in official docs at install time (CLAUDE.md rule 7). R3F v9 pairs with React 19; check the React peer range against the installed 19.2.x first.
- Canvas loads through a client wrapper using next/dynamic with ssr:false (not allowed in Server Components).
- Hero text paints as HTML first. 3D loads after. Static fallback for: reduced motion, no WebGL, low-end device, chunk failure.
- frameloop="demand" when idle, pause when off-screen, AdaptiveDpr, matcap/flat shading, no heavy lights.
- Car and track are procedural low-poly shapes in code first. GLB models later, if the owner supplies them.
- Borrow from Bruno Simon's engineering (palette texture, instancing, compressed textures, automatic mobile quality preset), not his "no HTML UI" navigation.
- Cursor: PR #16 replaced the native cursor with a dot + ring. Change it so the native cursor stays visible and the ring is an add-on (research flags hidden native cursors as a trend to avoid).

## 6. Drive mode game (new)
Opened from the hero's "Drive mode" button. A separate game view, not the scroll world. Mockup board: "01b · Drive mode game".

Gameplay:
- Top-down 2D canvas first (cheap, works today). A 3D version (R3F + physics) is a later option, not required.
- Controls: W/↑ throttle, S/↓ brake and reverse, A/D steer. Steering scales with speed. Esc returns to the track menu.
- Keys are captured only while the game canvas has focus. No global key handlers, so the page scrolls normally everywhere else.
- Key-summon (v2.4): a small "Press D to drive" hint sits beside the Drive mode button. D works only while the hero or the Drive button has focus (not as a page-wide shortcut), so single-key shortcuts cannot misfire for screen-reader or voice users. I believe WCAG 2.1.4 (Character Key Shortcuts) requires this or a way to turn it off; verify before build.
- Until the game ships, the Drive button and the hint are not rendered. No dead buttons.
- Start flow: pick a track, "Start engine", 3-2-1 countdown, drive.
- Crash rule: leaving the track surface (touching the wall) ends the race immediately.
- Score: distance covered along the track, laps counted. Going backwards reduces distance.
- HUD: track, score, lap, km/h, best.

Tracks:
- Mockup tracks are original: Rookie Oval (easy, wide), Hairpin GP (medium), The Esses (hard, narrow).
- Real circuit layouts: trace them from open map data in the build phase. Check the data license first and record it in docs/ASSETS.md. I have not verified any source yet.
- Never use "F1", "Formula 1" or official logos (trademark). Name tracks after places or nicknames only, after a check.

Scores and leaderboard:
- Stage 1 (ship first): browser-only. localStorage keys `circuit:scores:<trackId>` (top 5 per track) and `circuit:name`. Every read and write wrapped in try/catch; the game works when storage is blocked.
- Name entry on the finish screen only when the score makes the top 5. Max 12 characters, letters, numbers, space, `_` and `-` only.
- Finish screen is a race ticket (v2.4 decision), not a popup: track, laps, score, km/h best, rank shown as the "seat", the top 5 for that track with the new entry highlighted, plus "Race again" and "Change track". The ticket opens out of the crash point with the shared card-to-page animation (section 16). Reduced motion: no animation, plain state change.
- Label it honestly: "Leaderboard · this browser".
- Stage 2 (optional, later): global leaderboard. Needs:
  - A `scores` table in the existing Postgres (Drizzle), per-IP rate limit (Upstash), salted IP hash.
  - Name filtering (profanity list + length/charset rules) and an admin hide/delete path.
  - Basic anti-cheat: server checks that distance and laps are physically possible for the elapsed time; reject impossible runs. Scores sent from a browser can always be faked, so treat the board as for fun.
  - No personal data beyond the chosen name.

Accessibility and devices:
- Off on touch devices by default (WASD on a phone frustrates people). Option later: simple left/right tap buttons.
- The hero content never depends on the game. A visitor can ignore it completely.
- Reduced motion: the game still works when the visitor starts it (it is user-initiated), but there is no autoplay or demo loop.
- Visible focus ring on the game canvas; controls listed beside it.

## 7. Project gallery: WASD on desktop, scroll on mobile (new)
Mockup boards: "03 · Work" and "Mobile work gallery".
- Desktop (fine pointer + keyboard): the gallery is focusable. W/↑ moves down the road (further panels), S/↓ moves back, A/←/D/→ switch sides, Enter or Space opens the selected project's window card, Esc closes it.
- The selected panel lifts and turns toward the camera with an orange border. A status pill (aria-live) announces "Selected: <project>".
- Hover: the panel under the pointer comes forward in front of any panel hiding it, turns to face the camera and gets an orange border, without moving on screen (so it cannot flicker). The page header and filter row never block the pointer outside their own controls.
- Every panel is also a real link, so mouse users can just click and keyboard-only users can Tab.
- The window card is a Radix Dialog in the real build (focus trap, Esc, aria-modal). Its red traffic light closes it.
- Filter tabs above the gallery (All / Web / AI / Full-stack), idea from ishreya.in.
- Mobile and touch: no keys. A vertical list of window cards with scroll-snap, along an orange road line.
- In-development projects stay in the muted "In the garage" row on both.

## 8. Finish line pixel trail (new; now lives inside the footer finale, section 14)
Mockup board: "07 · Footer / Finish line". Inspired by the GitHub homepage footer.
- A graphite grid panel under the footer. Moving the mouse lights 15 px squares under the cursor plus a few scattered neighbors, in orange, light orange, cyan, off-white and amber. Each fades out over about 1.3 s.
- One small canvas, scoped to the footer grid. It stops redrawing once every square has faded.
- A car front peeks over an orange-and-white kerb stripe; its headlight "eyes" follow the mouse.
- Fine pointer only. Off under reduced motion. Touch devices see the static grid.

## 9. Other interactions
Proposals from names only for the Vengence UI / Skiper UI list. Source code not yet reviewed. Owner approves each row.
| Component | Proposed use |
|---|---|
| creepy-button | "See projects" button |
| flip-text | Hero role line |
| gooey-text-reveal | Preloader name reveal |
| morph-text | Drop |
| stats-counter | Highlights and research only. Real numbers only. |
| social-flip-button + staggered-grid | Contact socials |
| verse-cards | Drop |
| cursor-card | Project panels. Keep the site's own cursor ring. |
| image-reveal-list | Experience / log |
| highlight-grid | Certifications |
| scroll-dissolve-reveal | Text transitions between chapters |
| model-viewer | About: car viewer |
| solar-system | Skills orbit |
| ripple-displacement-slider | Project detail screenshots |
| ascii-glitch-ripple | Preloader background |
| animated-footer | Footer |
| glass-dock | Chapter dock and Drive mode switch |
| skiper26 theme toggle | Replace only if current behavior is kept |
| skiper39 canvas crowd | Finish line |
| skiper106 caret input | Skip |
| skiper102 debug panel | Never ships |
Also: rolling text on nav and footer (already on branch phase-c2-rolling-text), sticky card stack, window cards, command palette, heyclicky-style photos that expand on hover, openable folders, draggable stickers.
Licenses for both libraries must be checked before shipping.

Inspiration sources (owner-supplied and researched):
| Source | What to take |
|---|---|
| uxabhi.com | Time-of-day lighting, objects as section doors, Classic view toggle |
| ishreya.in | Short confident copy, project filter tabs, big headline scale. Do not copy the look (same city, same surname) |
| Figma "Portfolio 2026" (uxabhi, CC BY 4.0) | Structure for a downloadable PDF portfolio deck. Not for the site |
| Bruno Simon | Engineering and mobile quality preset; not 3D-only navigation |
| Spyker Cars (Awwwards) | One mood per chapter |
| heyclicky.com, Parinaz's Desktop Portfolio | Window chrome and folders, inside Work only |
| Dave Holloway (Awwwards) | Physics-draggable cards, for skill stickers |
| GitHub homepage | Footer pixel trail |
| aswinpanengal.me | Clean editorial look, three-column footer, animated finale scene with a pause button. Do not copy his crowd scene, portrait or jokes |
| truth.maison (read from page source 2026-12-06) | Card-to-page open, ticket tear, returning-visitor memory, form with timeout, print-style labels (section 16). Not its serif face, hidden variant switcher or per-room colours |
| Awwwards portfolio list, nominees only (2026-12-09; live sites not opened) | Andy Reff: playable golf portfolio with a visible "just read" exit, case studies mapped to holes, card-to-case transition. ZUI_OS: key-summoned mascot, keyboard-first. kyh.io: same stack, themes and view modes. Artem Gavrysh: cinematic top plus plain work list. Skip raw WebGL/GLSL |
Trends to avoid: 3D-only navigation, scroll-jacking, intro gates, sound on by default, hidden native cursor, text only inside the canvas.

## 10. Phases (one per session; each Claude Code prompt must produce an .md manifest of every touched file, full paths)
| Phase | Work | Verify |
|---|---|---|
| 0 | Machine setup: Node 24 + pnpm, install, dev server, existing tests. Suspend bundle test. | Site runs, test results listed |
| 1 | Content refresh (section 3). | content:check, owner reads copy |
| 2 | Pit Lane tokens, Day/Night themes, fonts, cursor fix (native cursor back). | axe on both themes; contrast checked with a tool |
| 3 | 3D foundation: lazy canvas, Lenis + ScrollTrigger rig, fallbacks, device tiers. | Fallback with WebGL off and reduced motion |
| 4 | Preloader + Hero / Garage + Classic view page + visible "Just read →" button. | 390, 768, 1440; no console errors; Classic view readable with JS off; button works with JS off |
| 5 | Work gallery: filter tabs, Turn 01-06 numbering, "In the pits" row, WASD navigation, window card dialog, mobile scroll list. | Keyboard-only pass; touch test on a real phone |
| 6 | Chapters 2, 4, 5, 6 (About, Research, Experience, Skills as a plain list). One PR each. | Desktop plus real phone |
| 7 | Finish line: footer columns, pit-lane finale, pixel trail, contact form with honest failure state. | Trail off under reduced motion and on touch; form shows no success unless the server confirms |
| 8 | Choreography layer (section 16): card-to-page open, ticket tear on contact, returning-visitor memory. | Reduced motion = instant, no animation; storage blocked = site still works; fly-to and card open play as one move |
| 9 | Drive mode game, stage 1: canvas game, tracks, crash rule, browser leaderboard, name entry, ticket finish, key-summon hint. Moves to v1.1 if the launch gate is hit first (section 17). | Unit tests for scoring, storage failure, name sanitising; keyboard-only start to finish |
| 10 | Interaction layer: only the components approved in section 9, command palette, rolling text, sticky stack. | Keyboard-only pass |
| 11 | Optional: global leaderboard (stage 2), real circuit layouts, draggable skill stickers. | Rate limit, name filter and impossible-score rejection tested |
| 12 | Polish, accessibility, performance, real devices. | Lighthouse numbers recorded |
| 13 | Launch checklist (PLAN.md Phase 7). | Done |

## 11. Mockup boards (design canvas)
| Board | Shows |
|---|---|
| 01 · Hero, Night | Pit Lane hero, pointer tilt, Drive mode button, Day switch, Classic view link |
| 01 · Hero, Day | Light theme hero, Night switch |
| 01b · Drive mode game | Playable game: track menu, countdown, crash, name entry, browser leaderboard |
| 03 · Work / Gallery straight | Filter tabs, WASD selection, window card on Enter |
| 04 · Research / Test track | NEAT generations, network card, metric placeholders |
| 07 · Footer / Finish line | Pixel trail grid, peeking car, contact buttons |
| Mobile fallback | Static hero poster, no WebGL |
| Mobile work gallery | Scroll-snap project list |
| Clean direction · Hero | Light editorial hero: giant uppercase headline, three-column intro, profile as a code object |
| Clean direction · Footer | Three columns, sign-off line, pit-lane finale with passing cars, pause button, pixel trail |
| Open transition · card to page (new, v2.4) | Project card expands from its own rectangle into the page while its title travels; reduced-motion version |
| Hero · ID tag (new, v2.4b) | Rope-hung ID card you drag into the headline; text bursts apart and swaps ("Hi, I'm Maanav..." to "I build..."); auto-swing, keyboard button, reduced-motion version |
| Project · exploded view (new, v2.4c) | Jarvis as five layers (Interface, API, Agent, Models, Notes + index) that pull apart; click a layer for tech and file paths; "Trace a question" walks one request through the layers; reduced-motion toggle |
| Ticket tear · CTA and Drive finish (new, v2.4) | Contact button tears like a ticket; Drive finish ticket with track, laps, score, rank |
Mockup limits: 3D is CSS, not WebGL; copy is draft; screenshots pending. The existing Drive mode board still shows the old popup finish; the ticket board supersedes it.

## 12. Risks
- Effects can bury the work. Projects and the paper must be findable in 10 seconds in Scroll mode, and in Classic view.
- The game is the biggest new time cost. It ships after the core site (Phase 9) and can move to v1.1.
- Effects stack: a fly-to, a card open and a ticket tear can fire on one click. Rule (changed 2026-12-10): the fly-to and the card open are one merged move, not two; nothing else may start during it. Every piece has a reduced-motion version.
- Gallery hover: a hovered panel comes forward in front of any panel hiding it, at the same screen position and size (no flicker), and the page header never blocks the pointer. Tested in the mockup only; check on the real build with a mouse and a trackpad.
- Hero toys: 3D car, Drive button and ID tag fight for attention. Rule: the ID tag is the one hero toy; the Drive button stays small, or absent until the game ships.
- ID tag: if the second line ("I build...") only appears after a crash, many visitors never see it. Both lines are always in the DOM and in Classic view, and the tag swings by itself after 8 s.
- Exploded view: it shows only what the repo proves. Do not draw auth, cloud hosting, a cache server or a job queue for Jarvis; none exist. Facts are from commit d378f7c; re-check against the latest commit before build.
- Jarvis public repo: personal test questions, a Mac account name, AI working files and old screenshots are visible. Clean before linking from the portfolio. Deleting lines does not remove them from git history.
- Single-key shortcut (D) can break accessibility if it is page-wide. Focus-scoped only.
- localStorage use (visit flag, name, scores) needs a one-line note in the privacy text. Not legal advice; check before launch.
- Scope creep: five reference rounds so far, and the repo still holds a placeholder page. References are frozen until Phase 3 ships (section 17).
- A global leaderboard invites abuse and fake scores; stage 1 stays browser-only.
- Trademark: no F1 branding. Track data needs a license check.
- Weak content makes 3D pointless: screenshots, paper link and resume PDF are needed.
- Mid-range phones: any chapter that is unusable falls back to its static version.

## 13. Needed from owner
| # | Need | Status |
|---|---|---|
| 1 | Tagline and intro copy (confirm or rewrite) | Open |
| 2 | NEAT paper link/DOI and exact figures | Open |
| 3 | Project screenshots, live and repo URLs | Open |
| 4 | Resume PDF (CGPA filled, dead maanavshah.dev link fixed) | Open |
| 5 | Approve or drop each component in section 9; send source for kept ones | Open |
| 6 | Videos: keep "no videos", or allow hover-only video loaded on demand | Open |
| 7 | Headline font: Syne or condensed | Open |
| 8 | Labels font: JetBrains Mono or Geist Mono | Open |
| 9 | Global leaderboard: yes (stage 2) or browser-only forever | Open |
| 10 | Real circuit layouts: which circuits, after license check | Open |
| 11 | NexGen end date and graduation date | Open |
| 12 | Contact env keys (Resend, Neon DATABASE_URL, Upstash) | Open |
| 13 | Praverse role wording approved by employer | Open |
| 14 | Palette | Done: Pit Lane |
| 15 | Drive mode | Done: in, as an opt-in game |
| 16 | Classic view | Proposed yes; confirm |
| 17 | Default look: clean editorial (light) or 3D Night hero | Open (section 14) |
| 18 | Body typeface: Space Grotesk (clean) or Syne + Inter | Open |
| 19 | Work gallery: add the camera fly-to on Enter/click (section 15) | Proposed yes; confirm |
| 20 | motionsites.ai prompt text for "prompt-hero" and "shadow-3d", if you want them used | Open |
| 21 | Order of the six projects (decides Turn 01-06) | Open |
| 22 | Drive mode finish: ticket | Done 2026-12-09 |
| 23 | Drive mode before launch, or as v1.1 after launch (my recommendation: v1.1) | Open |
| 24 | Hover video: allow, or cut (my recommendation: cut) | Open (same as item 6) |
| 25 | ID tag hero: confirm headline A and B wording, and the card face (photo yes or no; name and role only) | Open |
| 26 | To fit the ID tag, name one thing to move out of Must or Later (rule, section 17) | Open |
| 27 | Jarvis on the portfolio: yes or no. If yes: remove personal test questions from the public repo (and history), fix the README claims, run the web chat once with the real model, confirm the voice licences | Open |
| 28 | Exploded view: web chat only, or voice and MCP too (my recommendation: web chat only) | Open |

## 14. Clean direction and footer (inspired by aswinpanengal.me)
What the reference does (read from its HTML on 2026-11-19):
- Light warm background (#F7F4F0), near-black ink (#141414), one typeface (Space Grotesk), almost no colour, square or 6 px corners.
- Giant uppercase headline across the full width, then a three-column intro: greeting, "Currently at", short pitch.
- A code-object block that describes him as data, projects opened as folders, letter-wave hover on links.
- Footer: three columns (name + role, Explore links, Get in touch + ©), a sign-off line with "Back to top", then a full-width animated illustrated crowd scene with a pause button and a screen-reader description.

What we take:
| Idea | Our version |
|---|---|
| Clean look | Pit Lane Day tokens as the base: #F5F3EE background, #111317 ink, orange only for the main button and one full stop. Lots of space, thin #D9D5CC rules, 6 px corners. |
| Typography | Proposal: Space Grotesk for display and body, JetBrains Mono (or Geist Mono) for labels. Replaces Syne + Inter if approved. |
| Hero | "FULL-STACK ENGINEER." at about 168 px, uppercase. Three columns below: "Hi, I'm Maanav." + CTA, "Currently at Praverse Tech", and a `const maanav = {...}` code card. |
| Footer top | Three columns: "Maanav." + role, Explore links (rolling text), email + GitHub + LinkedIn + ©. Then "See you at the finish line." and "Back to top". |
| Footer finale | Our own scene, not his crowd: a pit-lane strip with low-poly cars passing at different speeds, a kerb stripe, a "PIT · MS" board, and a huge outlined "MAANAV." wordmark behind. The GitHub-style pixel trail runs on top when you hover. |
| Motion rules | Pause button (aria-pressed) like the reference. Cars start paused under reduced motion. Trail fine pointer only. |

What we do not take: his crowd illustration, his portrait treatment, his "{{ }}" label style, his footer joke, or a freelance page (we are a pure portfolio).

How this fits the 3D plan:
- The clean look covers the layout, type and spacing on every page. The 3D track stays for scroll transitions between chapters and for Drive mode, so the page reads clean first and moves second.
- Classic view becomes almost free: it is the clean layout with the canvas switched off.
- Open decision (item 17): which look loads first, the clean light hero or the 3D Night hero. Recommendation: clean light hero first (faster to read, faster LCP), with 3D appearing as you scroll and in Drive mode.

Phase changes:
- Phase 2 adds the clean layout rules and the typeface decision.
- Phase 7 builds this footer (columns + finale + pixel trail), replacing the earlier footer board.

## 15. More references (2026-11-19)
### Omnya Lab "Stadium" blueprint (free PDF)
What it is: a three.js stadium written entirely in code by Claude. 108,761 seats drawn as one InstancedMesh, each seat knowing its stand, block, row and number. Hovering lights up stands, blocks and seats with a price; sold-out seats go grey. One click flies the camera down to the seat in one continuous shot, and a "ticket" shows the view from that seat, with a VIP upgrade. Photoreal stills and clips come from AI image and video tools with the camera locked to the 3D.

What we take:
| Idea | Our version |
|---|---|
| Everything in code, one InstancedMesh, every instance knows its data | Track objects (cones, kerb blocks, grandstand seats, panels) as instanced meshes; each project panel carries its project id. Cheap to draw, easy to hit-test. |
| Hover lights up a block with its info | Hovering a project panel on the Work straight lights it orange and shows a small label (name + stack). Same as WASD selection. |
| One click flies the camera down in one continuous shot | Enter or click flies the camera to the selected panel in one smooth move (no cut), and the card opens out of the panel into the pit pass as the flight ends (section 16). Reduced motion: no flight, the card opens directly. |
| The "ticket" | Optional styling for the project card or the Drive mode finish screen: a race-ticket card (track, lap, score, seat = rank). |
| Hand the build to Claude Code with short prompts | Same working style we already use: one phase, one prompt, manifest of files. |

What we skip:
- The photoreal AI stills and Kling video clips. They are videos and heavy downloads, which conflicts with the "no videos" decision and mobile performance.
- The stadium itself as the site metaphor. One metaphor only: the circuit. (A grandstand next to the finish line can borrow the seat-instancing trick.)
- The paid "Full Blueprint". The three free prompts and the method are enough for us.

### Notion list "Free portfolio templates PT.3"
| Link | What it is | Verdict |
|---|---|---|
| Mondragon, Mondragon 4 (Framer) | Agency portfolio templates: crisp type, bold layouts | Look only for type scale and section rhythm. Framer templates are for Framer sites; do not copy the design into our code. |
| Nika Stern (Framer) | Art-director / fashion portfolio | Low fit for a developer portfolio. Skip. |
| Foldfolio (Framer) | Portfolio inside a foldable-phone frame with an opening animation and Basic / Glow / Orbit backdrops | Gimmick for us. Possible small idea: the "opening" animation for project windows. |
| motionsites.ai "prompt-hero", "shadow-3d" | AI website prompt library with animated hero ideas | The specific prompts load behind JavaScript, so I could not read them. Owner to paste the prompt text if wanted. |

## 16. Choreography layer (v2.4)
Built in Phase 8, before the Drive game. Small, finishable motion pieces that make the site feel designed. Details below come from truth.maison's page source (read 2026-12-06) and the Awwwards descriptions (read 2026-12-09); I have not used either live site.

| Piece | What it does | Our rules |
|---|---|---|
| Card-to-page open | A project card expands from its own rectangle into the project page (clip-path), while its title travels to the new heading | One shared animation, used in three places. Classic view and mobile list: the card opens into the page. 3D gallery: the camera fly-to (section 15) ends with the card opening out of the panel's own rectangle into the pit pass, started at about 80% of the flight so it reads as one move (mockup: Work-FlyTo). Drive finish: the race ticket opens out of the crash point (mockup: Game-Ticket). Closing plays it in reverse. Reduced motion: instant. Focus moves to the new heading |
| Ticket-tear CTA | The contact button tears like a ticket: a class toggles, the tear plays for about 520 ms, the button resets after about 1.8 s (timings read from truth.maison, ours to tune) | Animation never delays or fakes the send. Success text shows only after the server confirms. Same component styles the Drive finish ticket. Reduced motion: no tear, text changes only |
| Returning-visitor memory | localStorage `circuit:visited` skips the preloader on a repeat visit; `circuit:name` (set in Drive mode) lets the hero say "Welcome back, <name>" | Optional touches only. Every read and write in try/catch. No tracking, no server call. One line in the privacy text |
| Honest form fallback | Contact form uses an AbortController with an 8 s timeout. On timeout or network error it keeps the visitor's text and shows "Didn't send. Email me at maanavshah09@gmail.com" with a mailto link | Never show "sent" without a server OK. Phone number never published |
| Print-style labels | Small mono labels such as "TURN 01 / 06" and "IN THE PITS" | JetBrains Mono, at least 11.5 px |
| Turn numbering | Six shown projects are Turn 01 to 06. Numbers stay fixed when a filter tab is active. Three in-development projects sit in "In the pits" | Order is owner item 21 |
| Hero ID tag | A card on a rope hangs in the hero. Drag it into the headline: letters burst, headline A ("Hi, I'm Maanav, a full-stack engineer.") becomes B ("I build full-stack products that are fast, intelligent, and production-ready."); the next crash swaps back | 2D rope physics in plain code (no physics library), card is a DOM element. Auto-swing after 8 s, up to 4 times. "Swing the tag" button for keyboard users. Pointer drag has touch-action none on the card only. Pauses when the tab is hidden. Reduced motion and Classic view: no tag motion, both lines shown as text. Card content is placeholder (name, role, no photo, no ID number, no phone). Headline text is a draft; owner confirms (item 25). Mockup: Hero-ID-Tag |
| Project exploded view | Inside one project's detail page (pit pass), never in the hero. Layers pull apart on a button press; each layer is a real button listing its tech and file paths; "Trace a question" steps through the request, with a Next step button | Plain-text layer list always in the page (Classic view, keyboard, screen readers). Reduced motion: layers start apart, no auto-play. CSS 3D, no WebGL. Only facts the repo proves; unknown versions stay out. Mockup: Exploded-Jarvis |
| Visible "Just read →" | A real button in the hero that opens Classic view | Works with JS off. Also helps recruiters |

Not taken: truth.maison's serif display face, hidden variant switcher, per-room colours; Andy Reff's live visitor counter (it is the stage 2 leaderboard cost); ZUI_OS's draggable pixel mascot; raw WebGL or shader work.

## 17. Must / Later / Cut (v2.4)
Rule: anything new goes to Later by default. To move something into Must, remove something of equal size from Must.

### Must (the launch gate)
| Item | Phase | Note |
|---|---|---|
| Security fixes for the 38 known vulnerabilities, within current major versions | before 3 | Run before any 3D work |
| Content with every TODO(content) marker answered | 1 and ongoing | Owner answers needed (section 13) |
| 3D foundation with fallbacks | 3 | WebGL off and reduced motion tested |
| Hero, Classic view, visible "Just read →" | 4 | Clean light hero first. The ID tag is part of this row; if Phase 4 slips, the tag moves to the top of Later and the hero shows both lines as plain text |
| Work gallery: tabs, Turn numbering, WASD, window card, mobile list | 5 | Findable in 10 seconds |
| About, Research (real figures only), Experience, Skills as a plain list | 6 | NEAT figures need owner check |
| Footer columns, pit-lane finale, pixel trail, contact with honest failure state | 7 | |
| Choreography layer | 8 | Four pieces, section 16 |
| Polish, accessibility, real devices, Lighthouse, launch checklist | 12, 13 | Merge to main only here |

### Later (after the launch gate, in this order)
1. Drive mode game, stage 1 (browser leaderboard, ticket finish, key-summon hint). My recommendation is v1.1: it is the largest new build and the site is complete without it. You can overrule; if you do, it still waits behind everything in Must.
2. Project exploded view for Jarvis (blocked until the repo is cleaned and the web chat is run once with the real model; adding Jarvis makes seven projects, so item 21 changes).
3. Draggable skill stickers.
4. Interaction layer extras: command palette, hover-photo folders, approved Vengence/Skiper components.
5. Global leaderboard and real circuit layouts (needs server, rate limits, licence check).
6. Mobile tap controls for the game.
7. Per-project accent colours (each needs contrast checks in both themes).
8. Dawn and Dusk lighting moods per chapter.
9. PDF portfolio deck.

### Cut (not doing)
- Raw WebGL or GLSL shader work.
- Serif display face (Instrument Serif); Space Grotesk stays.
- Stadium metaphor, AI photoreal stills and video clips (Omnya), Foldfolio and Nika Stern templates.
- Hover video, unless you overrule (item 24).
- morph-text, verse-cards, caret input, debug panel.
- Hidden variant switcher, draggable pixel mascot, sound by default.
- Any new reference round before Phase 3 ships. Collecting inspiration is not progress.
