# PRD — Vanya Nain: A Hogwarts Experience (not a website)

> **v4 — FINAL architecture (owner-provided reference: harryPotter-main.zip):**
> The experience is a **scroll-scrubbed cinematic**: a 32-second pre-rendered Hogwarts
> flythrough video (moonlit Black Lake → castle approach → the Great Hall) pinned
> full-screen, its playhead driven by scroll (GSAP ScrollTrigger, `scrub`). Portfolio
> sections are overlay scenes that blur-fade in at progress ranges along the journey.
> Re-encoded with a 12-frame GOP for buttery scrubbing (`public/video/hogwarts.mp4`).
>
> Scene map: Hero (lake) → About (approach) → Skills (5 glowing potion cards → codex)
> → Projects (spell cards → codex) → Certifications (7 credential thumbs → codex with
> real images + verify links) → Experience (timeline) → Contact (Send an Owl, under
> the enchanted ceiling). One centered scrollable **codex modal** for all reading.
> Golden dust + wand cursor-trail on a 2D canvas overlay. No WebGL — nothing to break.
> Earlier procedural-3D and image-backdrop approaches were retired (v1–v3 below are
> historical context only).

## Vision
A cinematic, first-person journey through Hogwarts that happens to be a portfolio.
Every interaction should feel diegetic — you don't read a sidebar, you uncork a potion,
trace a constellation, ride a boat. Reference artwork drives every scene; 3D layers
add depth, motion and interactivity in front of it.

## Reference assets (public/images/…)
| Asset | Used for |
|---|---|
| `rooms/lake.jpg` — first-years boat crossing (movie still) | Entrance scene backdrop |
| `rooms/great-hall.webp` — candle-lit Great Hall artwork | Hub backdrop |
| `rooms/classroom.jpg` — dark wooden classroom | Charms (About), Transfiguration (Projects) |
| `rooms/potions.jpg` — Leavesden potions set (clean plate) | Potions (Skills) |
| `rooms/greenhouse.jpg` — herbology greenhouse | Herbology (Certifications) |
| `rooms/platform.jpg` — Platform 9¾ / Hogwarts Express | Journey (Experience) |
| `rooms/astronomy.jpg` — Astronomy Tower armillary | Owl Post (Contact) |
| `fx/feather.jpg` — white feather on black (additive blend → floats as light) | Charms feathers |
| Potion bottle art, snowy owl photo, taper candle photo | 3D modelling references only |

## Experience flow
1. **The Black Lake (entrance).** Movie-still backdrop. 3D: shimmering water plane,
   lantern-lit boats bobbing on the lake, moonlight glints. Hero: name / roles / quote /
   **ENTER THE CASTLE**.
2. **The boat crossing.** On enter: the fleet glides forward, the camera rides low on the
   water with a gentle rock, the backdrop slowly zooms (Ken Burns) toward the castle —
   then darkness, and the Great Hall blooms in.
3. **The Great Hall (hub).** Artwork backdrop + realistic 3D taper candles (wax cylinder,
   teardrop flame, halo, flicker light) floating at layered depths. Section Navigation
   panel = the only wayfinding (six classrooms).
4. **Classrooms.** Backdrop swaps behind a black transition; camera drifts in with
   parallax; each room has a diegetic interaction:

| Section | Room | Diegetic interaction |
|---|---|---|
| About Me | Charms | Real feather textures levitate (Wingardium Leviosa); floating parchment panel |
| Skills | Potions | **5 glowing potion bottles** (one per skill group, modelled on the blue-flask art). Click → cork pops, wisp rises, a floating label card reveals that group's skills. No sidebar. |
| Projects | Transfiguration | Golden armillary rings + morphing orb; floating spell-card panel |
| Certifications | Herbology | Fireflies + pollen; floating certificate panel |
| Experience | Platform 9¾ | Steam wisps + drifting letters over the Hogwarts Express platform; timeline panel |
| Contact | Astronomy Tower | **4 constellations** (Owl = email, plus GitHub, LinkedIn, Kaggle) drawn in stars + lines. Hover → constellation ignites + name label. Click → the link opens. A snowy owl sweeps through the tower. No sidebar. |

## Content panels (About / Projects / Certs / Experience)
Not full-height walls. Floating "spell book" cards: rounded parchment-glass, gold rules,
backdrop blur, slight 3D tilt that follows the cursor, staggered content reveal.

## Interaction model
- Raycasting only inside rooms that own interactives (bottles, constellations).
- Hover: cursor pointer + glow intensify + label. Click: open/act.
- A quiet hint chip ("Uncork a bottle…", "Touch a constellation…") appears bottom-center.
- Back button (← The Great Hall) always available; Exit to Entrance from the hall.

## Tech
Vite + Three.js (transparent canvas over CSS backdrop layer) + GSAP timelines.
All geometry procedural; textures canvas-generated or from reference photos.
No runtime model downloads. 60fps target: instanced/lightweight meshes, DPR clamp,
additive sprites over geometry where it reads better.

## Acceptance criteria
- Boat crossing feels like motion on water (rock + glide + zoom), ≤ 8s to the Hall.
- Candles read as real candles at rest and in motion (no grey tubes, no blob glows).
- Every skill is reachable only through bottles; every social only through constellations.
- No flat "website" moment: no visible scrollbars on 3D-only rooms, panels feel in-world.
- Clean console; works at 375px wide (tap = click).
