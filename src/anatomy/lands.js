// The "four lands" chooser: each organ drawn as a place in a landscape, in expanding poster panels.
import { gsap } from 'gsap';
import { L } from '../shared/i18n.js';
import { sfx } from '../shared/sound.js';
import { reduceMotion } from '../shared/fx.js';
import { icon, palm, bird, hut } from '../shared/ink.js';
import { ORGANS, ORDER } from './data.js';

const ground = (y = 430) => `<path d="M0 ${y} H400" stroke="var(--ink)" stroke-width="2"/>`;

const ART = {
  heart: () => `
    <g class="a-sun"><circle cx="200" cy="300" r="128" fill="var(--sun)"/>
    <path d="M200 352c-34-24-50-42-50-62 0-14 11-25 25-25 11 0 19 6 25 15 6-9 14-15 25-15 14 0 25 11 25 25 0 20-16 38-50 62Z" fill="none" stroke="#fff" stroke-width="3" opacity=".75"/></g>
    <rect x="0" y="430" width="400" height="130" fill="var(--paper)"/>
    ${ground()}
    ${[0, 1, 2, 3, 4].map((i) => `<rect class="a-rip" x="${110 + i * 12}" y="${442 + i * 11}" width="${180 - i * 24}" height="4" rx="2" fill="var(--sun)" opacity="${0.8 - i * 0.14}"/>`).join('')}
    ${palm({ x: 78, y: 430, h: 250, lean: 0.1, fronds: 10, s: 0.62 })}
    ${bird(300, 110, 0.8)}${bird(250, 80, 0.55)}`,
  lung: () => {
    const br = (x, y, a, len, d) => {
      if (!d) return '';
      const x2 = x + Math.cos(a) * len, y2 = y + Math.sin(a) * len;
      return `<path d="M${x.toFixed(1)} ${y.toFixed(1)} L${x2.toFixed(1)} ${y2.toFixed(1)}" stroke="var(--paper)" stroke-width="${d * 1.3}" stroke-linecap="round"/>` + br(x2, y2, a - 0.5, len * 0.7, d - 1) + br(x2, y2, a + 0.5, len * 0.7, d - 1);
    };
    return `
    <g class="a-breathe">
      <path d="M190 150 C120 150 70 230 64 330 C60 390 84 412 130 408 C176 404 186 380 186 330 V180Z" fill="var(--leaf)"/>
      <path d="M210 150 C280 150 330 230 336 330 C340 390 316 412 270 408 C224 404 214 380 214 330 V180Z" fill="var(--leaf)"/>
      ${br(190, 190, Math.PI * 0.62, 70, 5)}${br(210, 190, Math.PI * 0.38, 70, 5)}
    </g>
    <path d="M200 430 V150" stroke="var(--ink)" stroke-width="12" stroke-linecap="round"/>
    <path d="M200 196 L176 220 M200 196 L224 220" stroke="var(--ink)" stroke-width="8" stroke-linecap="round"/>
    ${ground()}
    <path d="M40 430 c6 -14 10 -14 14 0 M330 430 c6 -18 12 -18 16 0 M355 430 c4 -10 8 -10 10 0" stroke="var(--ink)" stroke-width="2" fill="none"/>
    ${bird(300, 96, 0.8)}${bird(112, 120, 0.6)}${bird(240, 70, 0.5)}`;
  },
  liver: () => `
    <circle cx="300" cy="150" r="46" fill="var(--turmeric)"/>
    <path d="M30 430 C40 330 110 250 210 230 C290 214 360 236 384 262 C370 330 300 400 200 430Z" fill="#c8742b"/>
    <path d="M70 410 C120 330 180 290 260 270 M110 425 C160 360 220 320 300 300" stroke="#9b521c" stroke-width="2" fill="none" opacity=".6"/>
    ${hut(250, 240, 0.42)}
    <path class="a-bile" d="M206 300 C190 340 214 370 190 400 C176 418 150 424 120 446 C96 462 80 480 60 520" stroke="var(--leaf)" stroke-width="7" fill="none" stroke-linecap="round" stroke-dasharray="14 10"/>
    <ellipse cx="160" cy="356" rx="20" ry="28" fill="var(--leaf)" transform="rotate(-20 160 356)"/>
    ${ground()}
    ${bird(110, 130, 0.7)}`,
  kidney: () => `
    <path d="M140 140 c-60 0 -86 60 -86 128 0 72 40 124 86 124 26 0 40 -20 34 -42 -6 -20 -26 -30 -26 -56 0 -26 28 -32 28 -62 0 -40 -12 -92 -36 -92Z" fill="var(--river)"/>
    <path d="M260 140 c60 0 86 60 86 128 0 72 -40 124 -86 124 -26 0 -40 -20 -34 -42 6 -20 26 -30 26 -56 0 -26 -28 -32 -28 -62 0 -40 12 -92 36 -92Z" fill="var(--river)"/>
    <g class="a-ripples" stroke="#fff" stroke-width="2.2" fill="none" opacity=".55" stroke-linecap="round">
      <path d="M90 230 q14 -8 28 0 t28 0"/><path d="M84 290 q14 -8 28 0 t28 0"/><path d="M252 230 q14 -8 28 0 t28 0"/><path d="M262 300 q14 -8 28 0 t28 0"/>
    </g>
    <path class="a-stream" d="M166 360 C180 410 190 440 198 470 M234 360 C222 410 210 440 202 470" stroke="var(--river)" stroke-width="5" fill="none" stroke-linecap="round" stroke-dasharray="8 8"/>
    <ellipse cx="200" cy="492" rx="54" ry="20" fill="var(--turmeric)" opacity=".85"/>
    <path d="M40 492 c4 -16 8 -16 10 0 M340 492 c5 -20 10 -20 12 0 M356 492 c3 -12 6 -12 8 0" stroke="var(--ink)" stroke-width="2" fill="none"/>
    ${bird(300, 90, 0.7)}`,
};

export function buildLands(root, t, onPick) {
  const list = root.querySelector('#landList');
  let active = 'heart';
  function render() {
    list.innerHTML = ORDER.map((id) => {
      const o = ORGANS[id];
      const [title, line] = L(o.land);
      return `<article class="land ${id === active ? 'active' : ''}" data-o="${id}" style="--c:${o.color}" tabindex="0">
        <div class="land-art"><svg viewBox="0 0 400 560" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${ART[id]()}</svg></div>
        <div class="land-spine"><span>${icon(o.icon)}${L(o.name)}</span></div>
        <div class="land-copy">
          <p class="land-kind">${icon(o.icon)} ${L(o.name)}</p>
          <h3>${title}</h3>
          <p>${line}</p>
          <button class="btn" data-go="${id}" style="--c:${o.color}"><span>${t('explore')}</span>${icon('arrow', 'arrow')}</button>
        </div>
      </article>`;
    }).join('');
    animate();
  }
  function animate() {
    if (reduceMotion) return;
    gsap.to(list.querySelectorAll('.a-sun'), { scale: 1.03, transformOrigin: '50% 50%', duration: 0.14, yoyo: true, repeat: -1, repeatDelay: 0.85, ease: 'power2.out' });
    gsap.to(list.querySelectorAll('.a-breathe'), { scale: 1.05, transformOrigin: '50% 30%', duration: 2.2, yoyo: true, repeat: -1, ease: 'sine.inOut' });
    gsap.to(list.querySelectorAll('.a-bile, .a-stream'), { attr: { 'stroke-dashoffset': -120 }, duration: 4, repeat: -1, ease: 'none' });
    gsap.to(list.querySelectorAll('.a-ripples path'), { x: 8, duration: 1.8, yoyo: true, repeat: -1, ease: 'sine.inOut', stagger: 0.3 });
    gsap.to(list.querySelectorAll('.a-rip'), { scaleX: 0.8, transformOrigin: '50% 50%', duration: 1.5, yoyo: true, repeat: -1, ease: 'sine.inOut', stagger: 0.2 });
  }
  function activate(id) {
    if (id === active) return;
    active = id;
    sfx('tap');
    list.querySelectorAll('.land').forEach((n) => n.classList.toggle('active', n.dataset.o === id));
  }
  list.addEventListener('click', (e) => {
    const go = e.target.closest('[data-go]');
    if (go) {
      const r = go.getBoundingClientRect();
      onPick(go.dataset.go, r.left + r.width / 2, r.top + r.height / 2);
      return;
    }
    const card = e.target.closest('.land');
    if (card) activate(card.dataset.o);
  });
  list.addEventListener('mouseover', (e) => {
    if (!matchMedia('(hover:hover)').matches) return;
    const card = e.target.closest('.land');
    if (card) activate(card.dataset.o);
  });
  list.addEventListener('keydown', (e) => {
    const card = e.target.closest('.land');
    if (card && e.key === 'Enter') activate(card.dataset.o);
  });
  render();
  return {
    render,
    show(intro) {
      root.hidden = false;
      if (!reduceMotion && intro) {
        gsap.from(root.querySelectorAll('.lands-head > *'), { y: 24, opacity: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out' });
        gsap.from(root.querySelectorAll('.land'), { y: 70, rotate: (i) => (i % 2 ? 2 : -2), opacity: 0, duration: 1, stagger: 0.1, ease: 'power3.out', delay: 0.15 });
      }
    },
    hide() {
      root.hidden = true;
    },
  };
}
