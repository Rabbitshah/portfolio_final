# PLAN-3D-v2.md — Maanav Shah portfolio, 3D rebuild

Status: DRAFT v2 (2026-10-26). Awaiting owner approval. Nothing below is built.
Supersedes: PLAN.md (goals, non-goals, Phase 3 order, bundle budget) and docs/PLAN-3D.md (v1 draft, kept untouched).
Still valid from PLAN.md: contact backend, content layer, SEO, tests, env handling, accessibility rules in CLAUDE.md.
Mockup: "Portfolio 3D Mockup" artifact (hero, work, research, mobile fallback).

## 1. Decisions made (from owner, 2026-10-26)
| Topic | Decision |
|---|---|
| Direction | Real 3D, scroll-driven, agency-level. Inspiration: Bruno Simon, Awwwards agency sites, heyclicky.com. |
| Old plan | Ignored. "No heavy WebGL" is dropped. |
| Bundle budget | Ignored for now. Keep recording the number. Do not delete bundle-budget.json. |
| Content | Use latest memory (section 3). |

## 2. Concept: "The Circuit"
You scroll along a stylized low-poly race track. Each section is a stop. All text is real HTML on top of one fixed canvas.
- Why it is true to Maanav: cars, sports, tech; the NEAT paper is a car learning a track.
- Scroll mode (default): camera rides a path. Works for recruiters and phones.
- Drive mode (optional, last): WASD drives a car in the same world. Cut it if time runs short.

| # | Chapter | Scene | Interaction |
|---|---|---|---|
| 0 | Preloader | Wireframe car assembles, "MS" | Skippable, under 2 s |
| 1 | Hero / Garage | Car on a track, tech shards float, scene tilts with pointer | Rolling-text nav, "See projects" button |
| 2 | About / Pit wall | Camera pulls back, notes screen | Car viewer (drag) |
| 3 | Work / Gallery straight | Project panels stand beside the road; in-development projects in "the garage" | Tilt on hover, open a window card |
| 4 | Research / Test track | NEAT generations: ghost cars crash, then finish a lap; small neural network | Replay generations slider |
| 5 | Experience / Checkpoints | Gates | Sticky card stack |
| 6 | Skills / Tool wall | Tech orbit | Hover to expand |
| 7 | Contact / Finish line | Finish gate | Socials, contact form (existing backend) |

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
| Videos | None. Screenshots and 3D only. |
| Tagline (draft) | "I build full-stack products that are fast, intelligent, and production-ready." Owner to confirm. |
| Intro copy | Must tie to cars, sports and technology. Mockup copy is a draft. |
| Research metrics | Do NOT publish 97% / 8 h vs 48 h until checked against the paper. |

## 4. Look
- Dark base #07080C, violet accent #7B6DFF (text variant #9A8FFF), amber #FFB547 for racing details.
- Fonts: Syne (display), Inter (body), JetBrains Mono (labels). The repo currently uses the green "Understory" palette and Instrument Serif; switching is a decision (see needs list).
- Text >= 11.5 px, tap targets >= 44 px, visible focus rings, prefers-reduced-motion respected.

## 5. Tech
Keep: Next.js App Router, React 19, TypeScript strict, Tailwind 4, Motion, Radix, Zod, Drizzle, Resend, Upstash.
Add: three, @react-three/fiber, @react-three/drei, lenis, gsap (+ScrollTrigger). Optional: @react-three/postprocessing. Drive mode only: @react-three/rapier.
Rules:
- Look up current stable versions in official docs at install time (CLAUDE.md rule 7). R3F v9 pairs with React 19; check the React peer range against the installed 19.2.x first.
- Canvas loads through a client wrapper using next/dynamic with ssr:false (not allowed in Server Components).
- Hero text paints as HTML first. 3D loads after. Static fallback for: reduced motion, no WebGL, low-end device, chunk failure.
- frameloop="demand" when idle, pause when off-screen, AdaptiveDpr, matcap/flat shading, no heavy lights.
- Car and track are procedural low-poly shapes in code first (no asset risk). GLB models later, if the owner supplies them.

## 6. Components (from the Vengence UI / Skiper UI list)
Proposals from names only. Source code not yet reviewed. Owner approves each row.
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
| glass-dock | Chapter dock and Drive switch |
| skiper26 theme toggle | Replace only if current behavior is kept |
| skiper39 canvas crowd | Finish line |
| skiper106 caret input | Skip |
| skiper102 debug panel | Never ships |
Also: rolling text on nav and footer (already on branch phase-c2-rolling-text), sticky card stack, window cards, command palette.
Licenses for both libraries must be checked before shipping.

## 7. Phases (one per session; each Claude Code prompt must produce an .md manifest of every touched file, full paths)
| Phase | Work | Verify |
|---|---|---|
| 0 | Machine setup: Node 24 + pnpm, install, dev server, existing tests. Suspend bundle test. | Site runs, test results listed |
| 1 | Content refresh (section 3). | content:check, owner reads copy |
| 2 | 3D foundation: lazy canvas, Lenis + ScrollTrigger rig, fallbacks, device tiers, palette switch. | Fallback with WebGL off and reduced motion |
| 3 | Preloader + Hero / Garage. | 390, 768, 1440; no console errors |
| 4 | Chapters 2-7, one PR each. | Desktop plus real phone |
| 5 | Interaction layer (approved components, command palette, window cards). | Keyboard-only pass |
| 6 | Drive mode (optional). | Esc exits; touch off or joystick |
| 7 | Polish, accessibility, performance, real devices. | Lighthouse numbers recorded |
| 8 | Launch checklist (PLAN.md Phase 7). | Done |

## 8. Risks
- Effects can bury the work. Projects and the paper must be findable in 10 seconds in Scroll mode.
- Weak content makes 3D pointless: screenshots, paper link and resume PDF are needed.
- Drive mode is the biggest time cost; it ships last and can be cut.
- Mid-range phones: any chapter that is unusable falls back to its static version.
- Palette change touches every component; do it once in Phase 2, through tokens.

## 9. Needed from owner
See the checklist in the chat reply (kept in sync with this list).
