# PLAN-3D.md — Maanav Shah portfolio, 3D rebuild

Status: DRAFT v1 (awaiting owner approval). Nothing below is built yet.
Supersedes: PLAN.md section 1 non-goals ("no heavy WebGL"), the Phase 3 order, and the bundle budget (suspended, see section 9).
Still valid from PLAN.md: contact backend, content layer, SEO, tests, env handling.

## 1. Concept: "The Circuit"
The portfolio is a stylized low-poly track. You travel it by scrolling. Each section is a stop on the track.
- Why: Maanav likes cars, sports and tech. The NEAT paper is about an autonomous car learning a track. The theme is true to him, not decoration.
- Sources of inspiration: Bruno Simon (playable world), Awwwards agency sites (scroll storytelling, heavy motion), heyclicky.com (window cards, rolling text, sticky stacks, tactile hover), Vengence UI and Skiper UI (component effects).

Two modes, one world:
| Mode | Who it is for | How |
|---|---|---|
| Scroll mode (default) | Recruiters, mobile, everyone | Camera rides a path as you scroll. All text is real HTML on top. |
| Drive mode (opt-in button) | Curious visitors, desktop | Keyboard (WASD/arrows) drives a car around the same world. Esc exits. |

## 2. Chapters (scroll order)
| # | Section | 3D scene | Interaction |
|---|---|---|---|
| 0 | Preloader | Wireframe car assembles from lines, "MS" monogram | Skippable, under 2 s |
| 1 | Hero / Garage | Car on a turntable, tech shards orbit, camera reacts to pointer | Rolling-text name, "See projects" button |
| 2 | About / Pit wall | Camera pulls back to pit wall, notes screen | Car viewer (drag to rotate) |
| 3 | Work / Gallery straight | Project panels stand along the road | Panels tilt on hover, open a window card |
| 4 | Research / Test track | NEAT cars learn a track, ghost cars fade in | Real paper metrics, DOI links |
| 5 | Experience / Checkpoints | Checkpoint gates | Sticky card stack (muted, no rotation) |
| 6 | Skills / Tool wall | Tech orbit | Hover to expand |
| 7 | Contact / Finish line | Finish gate, crowd | Socials, contact form |

## 3. Non-negotiables kept (cheap, and they protect you)
- All content is HTML. The canvas is decoration. Search engines and screen readers read the HTML.
- Fallback to the existing CSS cube / static image when: reduced motion, no WebGL, low-end device, WebGL chunk fails.
- No videos on the site (owner decision). Screenshots and 3D only.
- Never show: MediStaff HMS, any Praverse Tech project, phone number.
- Availability wording is "say hi" only.

## 4. Tech
Keep: Next.js (App Router), React 19, TypeScript strict, Tailwind 4, Motion, Radix, Zod, Drizzle, Resend, Upstash.
Add: three, @react-three/fiber, @react-three/drei, @react-three/postprocessing (optional), @react-three/rapier (drive mode only), lenis, gsap + ScrollTrigger.
Rules:
- Look up current stable versions in official docs at install time. Do not pin from memory.
- R3F v9 pairs with React 19. Check the React peer range against the installed React (19.2.x) before installing.
- The 3D canvas loads through a client wrapper with next/dynamic (ssr:false is not allowed in Server Components).
- frameloop="demand" when idle, stop rendering off-screen, AdaptiveDpr, matcap or flat shading (no heavy lights).

## 5. Assets
- Format: GLB with Draco, textures KTX2 where possible.
- Source options (owner to choose): (a) free CC0 low-poly packs (verify each license), (b) procedural shapes in code, (c) owner-made Blender models.
- Every third-party asset goes in docs/ASSETS.md with source URL and license.

## 6. Interaction map (components)
Proposals from component NAMES only. Code not yet reviewed. Owner approves or changes each row.
| Component | Proposed use |
|---|---|
| creepy-button | "See projects" button |
| gooey-text-reveal | Name reveal in preloader/hero |
| flip-text | Rotating role line in hero |
| morph-text | Drop (too many hero text effects) |
| stats-counter | Highlights strip and research metrics only. Real numbers only. |
| social-flip-button + staggered-grid | Contact socials |
| verse-cards | Drop (redundant) |
| cursor-card | Project panels. Keep the site's own cursor ring; do not add a second cursor |
| image-reveal-list | Experience / log list |
| highlight-grid | Certifications |
| scroll-dissolve-reveal | HTML text transitions between chapters |
| model-viewer | About: car viewer |
| solar-system | Skills tech orbit (inside the 3D world) |
| ripple-displacement-slider | Project detail pages (screenshots) |
| ascii-glitch-ripple | Preloader background |
| animated-footer | Footer |
| glass-dock | Chapter navigation dock + Drive mode switch |
| skiper-ui 26 (theme toggle) | Replace ThemeToggle only if it keeps current behavior |
| skiper-ui 39 (canvas crowd) | Contact finish-line crowd |
| skiper-ui 106 (caret input) | Skip (docs say not for production, needs extra package) |
| skiper-ui 102 (debug panel) | Never ships. Dev-only at most. |
Also from heyclicky/owner: rolling-text hover on nav and footer links, sticky card stack on Experience, window cards with working traffic lights, command palette.
Open risks: licenses for Vengence UI and Skiper UI (Skiper free tier needs attribution). Check before shipping.

## 7. Content refresh (from recent memory)
| Item | Decision |
|---|---|
| Current role | Software Development Engineer, Praverse Tech, since July 2026. Role only, no projects. Already in content/experience.ts. |
| NexGen internship | Ended 2026-07 in the repo. Confirm date. |
| Tutorly, SpendWise, Course Tracker | Show as "In development". Not yet in content/projects.ts. |
| 2D Platformer | Unfinished. Remove from site (earlier decision). |
| MediStaff HMS | Never on the site. |
| Intro copy | Tie to cars, sports and technology. |
| Hero tagline | Owner to choose (options in chat). |
| Education | Repo says finished B.Tech in 2026. Confirm. |

## 8. Phases
Every Claude Code prompt must ask for an .md manifest listing every file touched, with full paths.
| Phase | Work | Verify |
|---|---|---|
| 0 | New machine setup: Node/pnpm, install, run dev, run existing tests. Reset bundle test (budget suspended). | Site runs, tests green or known-failing list |
| 1 | Content refresh (section 7). | content:check list, owner reads copy |
| 2 | 3D foundation: lazy canvas shell, Lenis + ScrollTrigger rig, fallbacks, device tiers. | Fallback shows with WebGL off and reduced motion |
| 3 | Preloader + Hero/Garage. | Looks right at 390, 768, 1440; no console errors |
| 4 | Chapters 2 to 7. One chapter per PR. | Per chapter: desktop + real phone check |
| 5 | Interaction layer: rolling text, sticky stack, window cards, command palette, approved Vengence/Skiper components. | Keyboard-only pass |
| 6 | Drive mode (Rapier). | Esc exits, touch gets a simple joystick or stays off |
| 7 | Polish: accessibility, performance pass, real-device tests. | Lighthouse numbers recorded |
| 8 | Launch checklist from PLAN.md Phase 7. | Checklist done |

## 9. Performance
Bundle budget is suspended by owner decision. Do not delete it; stop enforcing it. Record the numbers anyway.
Soft goals (not gates): mobile Lighthouse Performance 80+, LCP under 2.5 s with the HTML hero painting first.
Kill rule: if a chapter is unusable on a mid-range phone, that chapter falls back to the static version on mobile.

## 10. Risks
- Too much effect hides the work. Recruiters skim: projects and research must be findable in 10 seconds in Scroll mode.
- Drive mode is the biggest time cost. It ships last and can be cut.
- 22 components is too many. Only approved ones ship.
- Weak content makes 3D pointless: screenshots, paper links, resume PDF are needed.
