# 🏰 Vanya Nain — The Girl Who Codes · A Wizarding Portfolio

A cinematic, scroll-driven journey through Hogwarts. A pre-rendered 3D flythrough —
moonlit Black Lake → castle gates → the Great Hall — plays as you scroll, and the
portfolio unfolds as **a story in five chapters and an epilogue**.

## Signature touches

- **Lumos opening** — the visitor lights the site themself; the ignition doubles as
  the browser gesture that starts the score.
- **Film title card** — *"Vanya Nain presents · The Wizarding Portfolio"* (click to skip).
- **Chapter structure** — every scene is a chapter with a Ravenclaw-blue numeral;
  a golden star rail on the right tracks progress and jumps between chapters.
- **VN wax-seal monogram** in the nav, echoed at the *"Mischief managed."* sign-off.
- **Wand-tip cursor**, spell-burst sparks on every click, drifting golden dust,
  and a subtle film grain over the whole picture.

## The journey

| Scroll | Scene | Content |
|---|---|---|
| Lake, moon & mist | Hero | Name, roles, tagline |
| Approaching the castle | About Me | Intro + house/status facts |
| At the walls | Skills | 5 glowing potion bottles — click to uncork a skill group |
| Through the doors | Projects | 5 spell cards — click for full details + GitHub links |
| The Great Hall | Certifications | 7 real credentials — click to inspect + verify |
| Deeper in | Experience | Timeline |
| The enchanted ceiling | Contact | GitHub / LinkedIn / Kaggle / Send an Owl |

## How it works

- `public/video/hogwarts.mp4` — 32s Hogwarts flythrough, re-encoded with a keyframe
  every 12 frames so scrubbing is smooth (`ffmpeg -g 12`).
- **GSAP ScrollTrigger** pins the stage and maps scroll progress → `video.currentTime`.
- Scenes are DOM overlays with blur-fade timelines; details open in a centered,
  scrollable **codex** modal.
- A 2D canvas adds drifting golden dust and a wand-trail under the cursor.
- **Sound**: the flythrough's own score (`public/audio/theme.m4a`) loops gaplessly via
  WebAudio behind the ♪ toggle in the nav — browsers block autoplay, so it starts on the
  first click; the preference is remembered. A soft two-note chime plays when the codex opens.
- No WebGL. Works everywhere the video plays.

## Run it

```bash
npm install
npm run dev      # local dev server
npm run build    # production build → dist/
```

## Edit content

Everything lives in [src/data.js](src/data.js) — identity, skills, projects,
certifications (images in `public/certs/`), experience and links.
Scene timing lives in the `SCENES` table at the top of [src/main.js](src/main.js).
