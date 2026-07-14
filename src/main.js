import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './styles.css';
import { IDENTITY, SKILLS, PROJECTS, CERTIFICATIONS, EXPERIENCE } from './data.js';
import { buildCodex, esc } from './ui.js';

gsap.registerPlugin(ScrollTrigger);

// ------------------------------------------------------------------ scenes
// The 32s Hogwarts flythrough: lake → castle → gates → the Great Hall.
// Each portfolio section owns a stretch of the journey.
const SCENES = [
  { id: 'hero',     nav: null,             rail: 'Opening — The Black Lake',        start: 0.0,  end: 0.13 },
  { id: 'about',    nav: 'About',          rail: 'Chapter I — The Girl Who Codes',  start: 0.13, end: 0.28 },
  { id: 'skills',   nav: 'Skills',         rail: 'Chapter II — The Potions Cabinet', start: 0.28, end: 0.44 },
  { id: 'projects', nav: 'Projects',       rail: 'Chapter III — The Book of Spells', start: 0.44, end: 0.60 },
  { id: 'certs',    nav: 'Certifications', rail: 'Chapter IV — The Trophy Room',    start: 0.60, end: 0.74 },
  { id: 'journey',  nav: 'Experience',     rail: 'Chapter V — Platform 9¾',         start: 0.74, end: 0.88 },
  { id: 'contact',  nav: 'Contact',        rail: 'Epilogue — The Owlery',           start: 0.88, end: 1.01 },
];

const SCENE_HTML = {
  hero: `
    <div class="scene-inner center">
      <div class="scene-kicker">✦ &nbsp;The Girl Who Codes&nbsp; ✦</div>
      <h1 class="hero-name">${IDENTITY.name.toUpperCase()}</h1>
      <div class="hero-roles">${IDENTITY.roles.join(' &nbsp;·&nbsp; ')}</div>
      <p class="hero-tagline">${IDENTITY.tagline}</p>
    </div>`,

  about: `
    <div class="scene-inner">
      <div class="scene-kicker"><span class="ch">Chapter I</span> — Across the Black Lake</div>
      <h2 class="scene-title">About Me</h2>
      <div class="scene-card">
        <p class="lead">${IDENTITY.intro}</p>
        <div class="fact-grid">
          <div class="fact"><div class="fact-k">Currently</div><div class="fact-v">${IDENTITY.status}</div></div>
          <div class="fact"><div class="fact-k">Education</div><div class="fact-v">${IDENTITY.education}</div></div>
          <div class="fact"><div class="fact-k">Hogwarts House</div><div class="fact-v">${IDENTITY.house} 🦅</div></div>
          <div class="fact"><div class="fact-k">Signature Element</div><div class="fact-v">${IDENTITY.wand} ✨</div></div>
        </div>
        <div class="spell-links" style="margin-top:22px">
          <a href="${IDENTITY.resume}" target="_blank" rel="noopener">📜 &nbsp;Summon my resume ↗</a>
        </div>
      </div>
    </div>`,

  skills: `
    <div class="scene-inner">
      <div class="scene-kicker"><span class="ch">Chapter II</span> — The Potions Cabinet</div>
      <h2 class="scene-title">Skills &amp; Magical Arsenal</h2>
      <p class="scene-sub">Uncork a bottle to reveal its ingredients</p>
      <div class="bottle-grid">
        ${SKILLS.map((g, i) => `
          <button class="bottle-card-btn" data-skill="${i}">
            <span class="bottle-glyph b${i}">●</span>
            <span class="bottle-name">${g.group}</span>
            <span class="bottle-count">${g.items.length} ingredients</span>
          </button>`).join('')}
      </div>
    </div>`,

  projects: `
    <div class="scene-inner">
      <div class="scene-kicker"><span class="ch">Chapter III</span> — The Book of Spells</div>
      <h2 class="scene-title">Projects</h2>
      <p class="scene-sub">Open a spell card for the full incantation</p>
      <div class="project-grid">
        ${PROJECTS.map((p, i) => `
          <button class="project-card" data-project="${i}">
            <span class="pc-icon">${p.icon}</span>
            <span class="pc-name">${p.spell}</span>
            <span class="pc-sub">${esc(p.subtitle)}</span>
          </button>`).join('')}
      </div>
    </div>`,

  certs: `
    <div class="scene-inner">
      <div class="scene-kicker"><span class="ch">Chapter IV</span> — The Trophy Room</div>
      <h2 class="scene-title">Certifications</h2>
      <p class="scene-sub">Touch a credential to inspect it</p>
      <div class="cert-grid">
        ${CERTIFICATIONS.map((c, i) => `
          <button class="cert-thumb" data-cert="${i}">
            <img src="${c.image}" alt="${esc(c.title)}" loading="lazy" />
            <span>${esc(c.issuer)}</span>
          </button>`).join('')}
      </div>
    </div>`,

  journey: `
    <div class="scene-inner">
      <div class="scene-kicker"><span class="ch">Chapter V</span> — Platform 9¾</div>
      <h2 class="scene-title">Experience &amp; Journey</h2>
      <div class="scene-card">
        <div class="timeline">
          ${EXPERIENCE.map((e) => `
            <div class="tl-item">
              <div class="tl-period">${e.period}</div>
              <h4>${esc(e.title)}</h4>
              <div class="tl-place">${esc(e.place)}</div>
              <p>${e.detail}</p>
            </div>`).join('')}
        </div>
      </div>
    </div>`,

  contact: `
    <div class="scene-inner center">
      <div class="scene-kicker"><span class="ch">Epilogue</span> — The Owlery, Under the Stars</div>
      <h2 class="scene-title">Send an Owl</h2>
      <div class="owl-links">
        <a class="owl-link" href="${IDENTITY.links.github}" target="_blank" rel="noopener">
          <span class="ol-icon">✦</span><span><span class="ol-label">GitHub</span><span class="ol-value">github.com/Vanyanain</span></span></a>
        <a class="owl-link" href="${IDENTITY.links.linkedin}" target="_blank" rel="noopener">
          <span class="ol-icon">✦</span><span><span class="ol-label">LinkedIn</span><span class="ol-value">vanya-nain</span></span></a>
        <a class="owl-link" href="${IDENTITY.links.kaggle}" target="_blank" rel="noopener">
          <span class="ol-icon">✦</span><span><span class="ol-label">Kaggle</span><span class="ol-value">kaggle.com/vanyanain</span></span></a>
      </div>
      <a class="send-owl" href="mailto:${IDENTITY.links.email}?subject=An%20owl%20from%20your%20portfolio">🦉 &nbsp;Send an Owl</a>
      <div class="mischief">
        <span class="mischief-seal">V✦N</span>
        <span class="mischief-text">Mischief managed.</span>
        <span class="mischief-sub">written &amp; directed by ${IDENTITY.name} · Ravenclaw · wit beyond measure</span>
      </div>
    </div>`,
};

// ------------------------------------------------------------------ build DOM
const scenesRoot = document.getElementById('scenes');
const sceneEls = {};
SCENES.forEach((s) => {
  const div = document.createElement('div');
  div.className = 'scene';
  div.dataset.scene = s.id;
  div.innerHTML = SCENE_HTML[s.id];
  scenesRoot.appendChild(div);
  sceneEls[s.id] = div;
});

const navLinks = document.getElementById('nav-links');
SCENES.filter((s) => s.nav).forEach((s) => {
  const a = document.createElement('button');
  a.className = 'nav-link';
  a.textContent = s.nav;
  a.addEventListener('click', () => scrollToScene(s));
  navLinks.appendChild(a);
});

// chapter progress rail — a wand of stars down the right edge
const rail = document.getElementById('rail');
const railDots = SCENES.map((s) => {
  const dot = document.createElement('button');
  dot.className = 'rail-dot';
  dot.title = s.rail;
  dot.innerHTML = '✦';
  dot.addEventListener('click', () => scrollToScene(s));
  rail.appendChild(dot);
  return dot;
});

const codex = buildCodex(() => chime());
scenesRoot.addEventListener('click', (e) => {
  const skill = e.target.closest('[data-skill]');
  if (skill) return codex.showSkillGroup(+skill.dataset.skill);
  const project = e.target.closest('[data-project]');
  if (project) return codex.showProject(+project.dataset.project);
  const cert = e.target.closest('[data-cert]');
  if (cert) return codex.showCert(+cert.dataset.cert);
});

// ------------------------------------------------------------------ the scrub
const video = document.getElementById('cine-video');
const cue = document.getElementById('scroll-cue');
let st = null;

function scrollToScene(s) {
  if (!st) return;
  const mid = (s.start + Math.min(s.end, 1)) / 2;
  window.scrollTo({ top: st.start + (st.end - st.start) * mid, behavior: 'smooth' });
}

function setupScrub() {
  const duration = video.duration || 32;
  const timelines = {};
  let activeId = null;

  SCENES.forEach((s) => {
    const inner = sceneEls[s.id].querySelector('.scene-inner');
    const bits = inner.children;
    gsap.set(sceneEls[s.id], { autoAlpha: 0 });
    const tl = gsap.timeline({ paused: true });
    tl.fromTo(sceneEls[s.id], { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01 });
    tl.fromTo(
      bits,
      { opacity: 0, y: 44, filter: 'blur(14px)' },
      { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.9, ease: 'power3.out', stagger: 0.12 }
    );
    timelines[s.id] = tl;
  });

  const applyProgress = (progress) => {
    video.currentTime = progress * duration;
    cue.classList.toggle('hidden', progress > 0.02);
    const current = SCENES.find((s) => progress >= s.start && progress < s.end) || SCENES[SCENES.length - 1];
    if (current.id !== activeId) {
      if (activeId && timelines[activeId]) timelines[activeId].reverse();
      timelines[current.id].play();
      activeId = current.id;
    }
    document.querySelectorAll('.nav-link').forEach((el, i) => {
      const s = SCENES[i + 1];
      el.classList.toggle('active', s && progress >= s.start && progress < s.end);
    });
    railDots.forEach((dot, i) => {
      const s = SCENES[i];
      dot.classList.toggle('active', progress >= s.start && progress < s.end);
      dot.classList.toggle('passed', progress >= s.end);
    });
  };

  st = ScrollTrigger.create({
    id: 'cine-scrub',
    trigger: '#cine',
    start: 'top top',
    end: '+=700%',
    pin: true,
    anticipatePin: 1,
    scrub: 0.6,
    onUpdate: (self) => applyProgress(self.progress),
  });
  applyProgress(0);
}

if (video.readyState >= 1) setupScrub();
else video.addEventListener('loadedmetadata', setupScrub, { once: true });

// ------------------------------------------------------------------ sparkles
// A light 2D layer: golden dust drifting up + a wand-trail under the cursor.
const canvas = document.getElementById('sparkles');
const ctx = canvas.getContext('2d');
let W, H;
function sizeCanvas() {
  W = canvas.width = innerWidth;
  H = canvas.height = innerHeight;
}
sizeCanvas();
addEventListener('resize', sizeCanvas);

const motes = Array.from({ length: 46 }, () => ({
  x: Math.random() * innerWidth,
  y: Math.random() * innerHeight,
  r: 0.6 + Math.random() * 1.6,
  vy: 0.12 + Math.random() * 0.3,
  tw: Math.random() * Math.PI * 2,
}));
const trail = [];
addEventListener('pointermove', (e) => {
  for (let i = 0; i < 2; i++) {
    trail.push({
      x: e.clientX + (Math.random() - 0.5) * 10,
      y: e.clientY + (Math.random() - 0.5) * 10,
      r: 1 + Math.random() * 1.8,
      life: 1,
      vx: (Math.random() - 0.5) * 0.7,
      vy: (Math.random() - 0.5) * 0.7 - 0.3,
    });
  }
  if (trail.length > 90) trail.splice(0, trail.length - 90);
});
// every click casts a small spell — a radial burst of golden sparks
addEventListener('pointerdown', (e) => {
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2 + Math.random() * 0.4;
    const sp = 1.2 + Math.random() * 2.4;
    trail.push({
      x: e.clientX,
      y: e.clientY,
      r: 1.2 + Math.random() * 1.6,
      life: 1,
      vx: Math.cos(a) * sp,
      vy: Math.sin(a) * sp - 0.4,
    });
  }
});

// film grain — a tiny noise tile, jittered by CSS steps() animation
(() => {
  const g = document.createElement('canvas');
  g.width = g.height = 128;
  const gctx = g.getContext('2d');
  const img = gctx.createImageData(128, 128);
  for (let i = 0; i < img.data.length; i += 4) {
    const v = Math.random() * 255;
    img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
    img.data[i + 3] = 26;
  }
  gctx.putImageData(img, 0, 0);
  document.getElementById('grain').style.backgroundImage = `url(${g.toDataURL()})`;
})();

(function drawSparkles() {
  requestAnimationFrame(drawSparkles);
  ctx.clearRect(0, 0, W, H);
  const t = performance.now() / 1000;
  for (const m of motes) {
    m.y -= m.vy;
    if (m.y < -4) { m.y = H + 4; m.x = Math.random() * W; }
    const a = 0.25 + Math.sin(t * 1.4 + m.tw) * 0.2;
    ctx.beginPath();
    ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(224, 185, 105, ${Math.max(a, 0.05)})`;
    ctx.fill();
  }
  for (let i = trail.length - 1; i >= 0; i--) {
    const p = trail[i];
    p.life -= 0.025;
    if (p.life <= 0) { trail.splice(i, 1); continue; }
    p.x += p.vx;
    p.y += p.vy;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r * p.life, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(240, 208, 130, ${p.life * 0.8})`;
    ctx.fill();
  }
})();

// ------------------------------------------------------------------ sound
// The flythrough's own score, looped gaplessly via WebAudio, behind a ♪ toggle.
// Browsers block autoplay, so nothing sounds until the visitor interacts.
const soundBtn = document.getElementById('sound-toggle');
let audioCtx = null;
let themeGain = null;
let soundOn = false;
let themeLoaded = false;

async function ensureAudio() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    themeGain = audioCtx.createGain();
    themeGain.gain.value = 0;
    themeGain.connect(audioCtx.destination);
  }
  if (audioCtx.state === 'suspended') await audioCtx.resume();
  if (!themeLoaded) {
    themeLoaded = true;
    try {
      const buf = await (await fetch('/audio/theme.m4a')).arrayBuffer();
      const audio = await audioCtx.decodeAudioData(buf);
      const src = audioCtx.createBufferSource();
      src.buffer = audio;
      src.loop = true;
      src.connect(themeGain);
      src.start();
    } catch {
      themeLoaded = false;
    }
  }
}

async function setSound(on) {
  soundOn = on;
  soundBtn.classList.toggle('on', on);
  localStorage.setItem('hogwarts-sound', on ? '1' : '0');
  if (on) {
    await ensureAudio();
    themeGain.gain.cancelScheduledValues(audioCtx.currentTime);
    themeGain.gain.linearRampToValueAtTime(0.45, audioCtx.currentTime + 1.2);
  } else if (audioCtx) {
    themeGain.gain.cancelScheduledValues(audioCtx.currentTime);
    themeGain.gain.linearRampToValueAtTime(0, audioCtx.currentTime + 0.6);
  }
}
soundBtn.addEventListener('click', () => setSound(!soundOn));

// a soft two-note sparkle when the codex opens
function chime() {
  if (!soundOn || !audioCtx) return;
  [[1318.5, 0], [1975.5, 0.09]].forEach(([freq, delay]) => {
    const osc = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.value = freq;
    g.gain.setValueAtTime(0.0001, audioCtx.currentTime + delay);
    g.gain.exponentialRampToValueAtTime(0.12, audioCtx.currentTime + delay + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + delay + 0.7);
    osc.connect(g);
    g.connect(audioCtx.destination);
    osc.start(audioCtx.currentTime + delay);
    osc.stop(audioCtx.currentTime + delay + 0.8);
  });
}

// ------------------------------------------------------------------ opening
// Loading → "Lumos" (the visitor lights the site themself — which is also the
// user gesture the browser needs for sound) → film title card → the journey.
document.body.classList.add('locked');
const loader = document.getElementById('loader');
const loaderFill = document.getElementById('loader-fill');
const loaderHint = document.getElementById('loader-hint');
const lumosBtn = document.getElementById('lumos');
const titlecard = document.getElementById('titlecard');

const HINTS = [
  'Rowing across the Black Lake…',
  'Lighting the floating candles…',
  'Bribing the Fat Lady for the password…',
  'Polishing the trophy room…',
];
let hintI = 0;
const hintCycle = setInterval(() => {
  loaderHint.textContent = HINTS[++hintI % HINTS.length];
}, 2200);

let progress = 0;
let videoReady = false;
video.addEventListener('canplaythrough', () => { videoReady = true; }, { once: true });
setTimeout(() => { videoReady = true; }, 8000); // don't hold the gates forever

const fakeLoad = setInterval(() => {
  const cap = videoReady ? 100 : 88;
  progress = Math.min(cap, progress + 5 + Math.random() * 12);
  loaderFill.style.width = progress + '%';
  if (progress >= 100) {
    clearInterval(fakeLoad);
    clearInterval(hintCycle);
    loaderHint.textContent = 'Whenever you are ready — say the word.';
    loader.classList.add('ready');
  }
}, 180);

lumosBtn.addEventListener('click', async () => {
  loader.classList.add('ignite');
  if (localStorage.getItem('hogwarts-sound') !== '0') setSound(true);
  await new Promise((r) => setTimeout(r, 750));
  loader.classList.add('hidden');
  playTitleCard();
});

function playTitleCard() {
  titlecard.classList.add('visible');
  const lines = titlecard.querySelectorAll('.tc-line');
  const tl = gsap.timeline({ onComplete: endTitleCard });
  tl.fromTo(lines[0], { opacity: 0, letterSpacing: '0.6em' }, { opacity: 1, letterSpacing: '0.3em', duration: 1.1, ease: 'power2.out' });
  tl.to(lines[0], { opacity: 0, duration: 0.6, ease: 'power2.in' }, '+=0.9');
  tl.fromTo(lines[1], { opacity: 0, y: 18, filter: 'blur(10px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1, ease: 'power3.out' });
  tl.fromTo(lines[2], { opacity: 0 }, { opacity: 1, duration: 0.8 }, '-=0.4');
  tl.to([lines[1], lines[2]], { opacity: 0, duration: 0.7, ease: 'power2.in' }, '+=1.2');
  titlecard.addEventListener('click', () => tl.progress(1), { once: true });
  function endTitleCard() {
    titlecard.classList.remove('visible');
    document.body.classList.remove('locked');
    ScrollTrigger.refresh();
  }
}
