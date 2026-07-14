import { SKILLS, PROJECTS, CERTIFICATIONS } from './data.js';

const ui = document.getElementById('ui');

function el(html) {
  const t = document.createElement('template');
  t.innerHTML = html.trim();
  return t.content.firstElementChild;
}

export const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

function head(kicker, title) {
  return `<div class="room-kicker">✦ ${kicker}</div><h2>${title}</h2><div class="rule"></div>`;
}

// The Codex — one centered, scrollable reading surface for detailed content.
export function buildCodex(onOpen) {
  const wrap = el(`
    <div class="codex-wrap">
      <div class="codex">
        <button class="codex-close" aria-label="Close">✕</button>
        <div class="codex-body"></div>
      </div>
    </div>`);
  const body = wrap.querySelector('.codex-body');
  const hide = () => wrap.classList.remove('visible');
  const show = (html) => {
    body.innerHTML = html;
    body.scrollTop = 0;
    wrap.classList.add('visible');
    onOpen?.();
  };
  wrap.querySelector('.codex-close').addEventListener('click', hide);
  wrap.addEventListener('click', (e) => { if (e.target === wrap) hide(); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape') hide(); });
  ui.appendChild(wrap);

  return {
    hide,
    showSkillGroup(i) {
      const g = SKILLS[i];
      show(`
        ${head('Potions Classroom', `${g.icon} ${g.group}`)}
        <p class="lead">Uncorked. The ingredients of this brew:</p>
        <div class="chips chips-lg">${g.items.map((s) => `<span class="chip">${esc(s)}</span>`).join('')}</div>`);
    },
    showProject(i) {
      const p = PROJECTS[i];
      show(`
        ${head('Book of Spells', `${p.icon} ${p.spell}`)}
        <p class="codex-sub">${esc(p.subtitle)}</p>
        <p class="lead">${p.description}</p>
        <div class="chips" style="margin-top:18px">${p.stack.map((s) => `<span class="chip">${esc(s)}</span>`).join('')}</div>
        <div class="spell-links" style="margin-top:22px">${p.links.map((l) => `<a href="${l.url}" target="_blank" rel="noopener">${l.label} ↗</a>`).join('')}</div>`);
    },
    showCert(i) {
      const c = CERTIFICATIONS[i];
      show(`
        ${head('Herbology Classroom', c.title)}
        <img class="hero-img" src="${c.image}" alt="${esc(c.title)} certificate" />
        <p class="lead">Issued by <strong>${esc(c.issuer)}</strong>.</p>
        ${c.url ? `<div class="spell-links" style="margin-top:16px"><a href="${c.url}" target="_blank" rel="noopener">Verify credential ↗</a></div>` : ''}`);
    },
  };
}
