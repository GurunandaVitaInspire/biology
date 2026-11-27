import '../shared/base.css';
import './hub.css';
import { gsap } from 'gsap';
import { makeT, applyI18n, toggleLang, onLang, lang } from '../shared/i18n.js';
import { sfx, soundOn, setSound } from '../shared/sound.js';
import { xpChip, getProgress, BADGES, showBadges } from '../shared/xp.js';
import { toast, reduceMotion } from '../shared/fx.js';
import { registerSW, saveOffline, isOfflineSaved, markOfflineSaved } from '../shared/pwa.js';
import { icon, palm, bird, hut, studentShape, paperGrain, sunReveal, sunOpen } from '../shared/ink.js';

registerSW();
gsap.ticker.lagSmoothing(0);
paperGrain({ animated: true });

const t = makeT({
  en: {
    brand: 'Bio Explorer',
    note: 'A biology journey for young explorers',
    title: 'Life is a <em>living landscape</em>',
    sub: 'Your heart is a sun. Your lungs are trees. Your blood is a river. Come and explore the land inside you.',
    begin: 'Begin the journey',
    hint: 'or touch the sun',
    choose: 'Choose a world',
    w1: 'The red river',
    w1k: 'Blood groups',
    w1d: 'Meet the red cells, mix blood in the lab, save patients at the blood bank and discover why your blood is A, B, AB or O.',
    w2: 'The living land',
    w2k: 'Human body · four organs',
    w2d: 'Walk through the heart, lungs, liver and kidneys in 3D, ride a blood cell between them, and step inside each one.',
    enter: 'Enter',
    n1: 'heart = sun',
    n2: 'lungs = trees',
    n3: 'liver = hill',
    n4: 'kidneys = lakes',
    offline: 'Save for offline',
    saving: 'Saving… {p}%',
    saved: 'Saved. It now works without internet.',
    savedBtn: 'Saved for offline',
    noOffline: 'Offline saving is not available here.',
    badges: 'My badges',
  },
  te: {
    brand: 'బయో ఎక్స్‌ప్లోరర్',
    note: 'చిన్నారి అన్వేషకుల జీవశాస్త్ర ప్రయాణం',
    title: 'జీవం ఒక <em>సజీవ భూగోళం</em>',
    sub: 'మీ గుండె ఒక సూర్యుడు. మీ ఊపిరితిత్తులు చెట్లు. మీ రక్తం ఒక నది. రండి, మీ లోపలి భూమిని అన్వేషిద్దాం.',
    begin: 'ప్రయాణం మొదలుపెట్టండి',
    hint: 'లేదా సూర్యుడిని తాకండి',
    choose: 'ఒక లోకాన్ని ఎంచుకోండి',
    w1: 'ఎర్రని నది',
    w1k: 'రక్త వర్గాలు',
    w1d: 'ఎర్ర కణాలను కలవండి, ల్యాబ్‌లో రక్తం కలపండి, బ్లడ్ బ్యాంక్‌లో రోగులను కాపాడండి, మీ రక్తం A, B, AB లేదా O ఎందుకో తెలుసుకోండి.',
    w2: 'సజీవ భూమి',
    w2k: 'మానవ శరీరం · నాలుగు అవయవాలు',
    w2d: 'గుండె, ఊపిరితిత్తులు, కాలేయం, మూత్రపిండాలను 3D లో చూడండి, రక్త కణంపై వాటి మధ్య ప్రయాణించండి, ప్రతి దాని లోపలికి వెళ్ళండి.',
    enter: 'లోపలికి',
    n1: 'గుండె = సూర్యుడు',
    n2: 'ఊపిరితిత్తులు = చెట్లు',
    n3: 'కాలేయం = కొండ',
    n4: 'మూత్రపిండాలు = సరస్సులు',
    offline: 'ఆఫ్‌లైన్ కోసం సేవ్ చేయండి',
    saving: 'సేవ్ అవుతోంది… {p}%',
    saved: 'సేవ్ అయింది. ఇప్పుడు ఇంటర్నెట్ లేకున్నా పనిచేస్తుంది.',
    savedBtn: 'ఆఫ్‌లైన్‌కు సేవ్ అయింది',
    noOffline: 'ఇక్కడ ఆఫ్‌లైన్ సేవ్ అందుబాటులో లేదు.',
    badges: 'నా బ్యాడ్జీలు',
  },
});

const $ = (s) => document.querySelector(s);
const fillIcons = (root = document) => root.querySelectorAll('[data-ico]').forEach((el) => (el.innerHTML = icon(el.dataset.ico)));
$('#topActions').prepend(xpChip());

/* =================== The poster illustration =================== */
const SUN = { x: 470, y: 296, r: 196 };
function buildHero() {
  const S = (x) => x + 110; // student offset x
  $('#heroSvg').innerHTML = `
  <defs>
    <clipPath id="studentClip">${studentShape('#000')}</clipPath>
    <clipPath id="aboveWater"><rect x="0" y="0" width="760" height="572"/></clipPath>
    <linearGradient id="landFade" x1="0" y1="0" x2="0" y2="1"><stop offset=".6" stop-color="#fff" stop-opacity="0"/><stop offset=".78" stop-color="#fff"/></linearGradient>
    <mask id="landMask"><rect x="0" y="110" width="440" height="410" fill="url(#landFade)"/></mask>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#faf6ec"/><stop offset="1" stop-color="#f7c9ae"/></linearGradient>
  </defs>
  <g clip-path="url(#aboveWater)"><g id="sunRise"><circle id="sunDisc" cx="${SUN.x}" cy="${SUN.y}" r="${SUN.r}" fill="var(--sun)"/></g></g>
  <g id="sunWater" fill="var(--sun)">${[0, 1, 2, 3, 4, 5].map((i) => `<rect class="rip" x="${SUN.x - 150 + i * 14}" y="${586 + i * 9}" width="${300 - i * 28}" height="4" rx="2" opacity="${0.75 - i * 0.1}"/>`).join('')}</g>
  <path id="horizon" d="M10 572 H750" stroke="var(--ink)" stroke-width="2"/>
  <g id="water" stroke="var(--ink)" stroke-width="1.6" stroke-linecap="round" opacity=".45">${[0, 1, 2, 3, 4].map((i) => `<path class="wave" d="M${40 + i * 120} ${590 + (i % 3) * 14} h${50 + (i % 2) * 30}"/>`).join('')}</g>
  ${hut(70, 572, 0.62)}
  <g id="palms">${palm({ x: 652, y: 572, h: 452, lean: -0.07, fronds: 12, s: 1 })}${palm({ x: 712, y: 572, h: 330, lean: 0.15, fronds: 10, s: 0.82 })}</g>
  <g id="student" transform="translate(110 52)">
    ${studentShape('var(--ink)')}
    <g clip-path="url(#studentClip)" mask="url(#landMask)">
      <rect x="0" y="110" width="440" height="410" fill="url(#sky)"/>
      <circle cx="236" cy="440" r="40" fill="var(--sun)"/>
      <path d="M0 474 C60 446 120 456 170 470 C230 444 300 438 360 462 C400 454 430 462 440 468 V520 H0Z" fill="#2f4a36"/>
      <path d="M0 494 C80 478 160 488 240 498 C300 492 380 482 440 492 V520 H0Z" fill="var(--ink)"/>
      <path d="M96 520 C150 508 196 504 220 496 C246 488 292 486 304 492" stroke="var(--sun)" stroke-width="5" fill="none" stroke-linecap="round"/>
      ${palm({ x: 318, y: 492, h: 92, lean: 0.12, fronds: 9, s: 0.3 })}${palm({ x: 350, y: 496, h: 70, lean: -0.1, fronds: 8, s: 0.25 })}
      ${bird(190, 412, 0.4)}${bird(214, 398, 0.3)}
    </g>
  </g>
  <g id="dust"></g>
  <g id="birds">${bird(S(230), 130, 0.95)}${bird(S(290), 96, 0.7)}${bird(S(170), 110, 0.6)}${bird(S(330), 64, 0.5)}</g>`;
}

/* ---------- Living poster: sun beat, palm sway, birds, dust, water ---------- */
let dustRun = null;
function animateHero() {
  const svg = $('#heroSvg');
  const sun = svg.querySelector('#sunDisc');
  // the sun beats like a heart (lub-dub)
  gsap.timeline({ repeat: -1, repeatDelay: 0.55 })
    .to(sun, { attr: { r: SUN.r * 1.025 }, duration: 0.12, ease: 'power2.out' })
    .to(sun, { attr: { r: SUN.r }, duration: 0.18, ease: 'power2.in' })
    .to(sun, { attr: { r: SUN.r * 1.014 }, duration: 0.1, ease: 'power2.out' })
    .to(sun, { attr: { r: SUN.r }, duration: 0.3, ease: 'sine.inOut' });
  svg.querySelectorAll('#palms > .palm').forEach((p, i) => {
    gsap.to(p, { rotation: i ? 1.6 : -1.3, svgOrigin: `${p.dataset.ox} ${p.dataset.oy}`, duration: 3.2 + i, yoyo: true, repeat: -1, ease: 'sine.inOut' });
    const c = p.querySelector('.crown');
    gsap.to(c, { rotation: i ? -3.5 : 3, svgOrigin: `${c.dataset.tx} ${c.dataset.ty}`, duration: 2.1 + i * 0.6, yoyo: true, repeat: -1, ease: 'sine.inOut' });
  });
  svg.querySelectorAll('#birds .bird').forEach((b, i) => {
    const tr = b.getAttribute('transform');
    const m = /translate\(([-\d.]+) ([-\d.]+)\) scale\(([-\d.]+)\)/.exec(tr);
    const [x, y, s] = m.slice(1).map(Number);
    const dir = i % 2 ? 1 : -1;
    const o = { k: 0 };
    gsap.to(o, {
      k: 1,
      duration: 9 + i * 2.5,
      repeat: -1,
      ease: 'none',
      delay: -i * 2.2,
      onUpdate: () => {
        const k = o.k;
        const bx = x + dir * k * 260 + Math.sin(k * 9) * 8;
        const by = y - k * 120 + Math.sin(k * 14 + i) * 6;
        b.setAttribute('transform', `translate(${bx} ${by}) scale(${s * (1 - k * 0.4)})`);
        b.setAttribute('opacity', Math.min(1, k * 6, (1 - k) * 4));
      },
    });
  });
  svg.querySelectorAll('.rip').forEach((r, i) => gsap.to(r, { scaleX: 0.82, transformOrigin: '50% 50%', duration: 1.4 + i * 0.2, yoyo: true, repeat: -1, ease: 'sine.inOut' }));
  svg.querySelectorAll('.wave').forEach((w, i) => gsap.to(w, { x: i % 2 ? 18 : -18, duration: 3 + i * 0.4, yoyo: true, repeat: -1, ease: 'sine.inOut' }));

  // ink fragments drifting off the back of the student's head (the double-exposure edge)
  const dust = svg.querySelector('#dust');
  const N = reduceMotion ? 0 : 34;
  const P = [];
  const spawn = (p, fresh) => {
    p.x = 150 + Math.random() * 60;
    p.y = 170 + Math.random() * 170;
    p.vx = -18 - Math.random() * 40;
    p.vy = -8 - Math.random() * 22;
    p.r = Math.random() * 360;
    p.life = fresh ? Math.random() * 4 : 0;
    p.max = 3 + Math.random() * 3;
  };
  for (let i = 0; i < N; i++) {
    const el = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    const sz = 3 + Math.random() * 6;
    el.setAttribute('d', i % 3 ? `M0 ${-sz} L${sz} ${sz} L${-sz} ${sz * 0.6}Z` : `M${-sz} ${-sz}h${sz * 1.6}v${sz * 1.3}h${-sz * 1.6}Z`);
    el.setAttribute('fill', i % 7 === 0 ? 'var(--sun)' : 'var(--ink)');
    dust.appendChild(el);
    const p = { el };
    spawn(p, true);
    P.push(p);
  }
  let last = performance.now();
  const tick = (now) => {
    if ($('#hero').hidden || document.hidden) {
      last = now;
      dustRun = requestAnimationFrame(tick);
      return;
    }
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    for (const p of P) {
      p.life += dt;
      if (p.life > p.max) spawn(p, false);
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.r += 40 * dt;
      const k = p.life / p.max;
      p.el.setAttribute('transform', `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) rotate(${p.r.toFixed(0)}) scale(${(1 - k * 0.6).toFixed(2)})`);
      p.el.setAttribute('opacity', Math.min(1, k * 5, (1 - k) * 1.5).toFixed(2));
    }
    dustRun = requestAnimationFrame(tick);
  };
  if (N) dustRun = requestAnimationFrame(tick);
}

function heroEntrance() {
  if (reduceMotion) return;
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
  const hz = $('#horizon');
  tl.fromTo(hz, { attr: { 'stroke-dasharray': '740 740', 'stroke-dashoffset': 740 } }, { attr: { 'stroke-dashoffset': 0 }, duration: 1.1, ease: 'power2.inOut' }, 0)
    .from('#sunRise', { y: 330, duration: 1.6, ease: 'power3.out' }, 0.2)
    .from('#sunWater', { opacity: 0, duration: 1 }, 0.9)
    .from('#palms > .palm', { scaleY: 0, transformOrigin: '50% 100%', duration: 1.2, stagger: 0.15, ease: 'back.out(1.3)' }, 0.5)
    .from('#student', { y: 80, opacity: 0, duration: 1.2 }, 0.6)
    .from('#birds', { opacity: 0, duration: 1 }, 1.3)
    .from('.hero-note', { y: 18, opacity: 0, duration: 0.7 }, 0.3)
    .from('#heroTitle .w', { yPercent: 70, opacity: 0, filter: 'blur(10px)', duration: 1, stagger: 0.09, ease: 'power4.out', clearProps: 'filter' }, 0.45)
    .from('.hero-sub, .hero-cta', { y: 20, opacity: 0, duration: 0.8, stagger: 0.1 }, 0.9);
}

/* =================== Two worlds artwork =================== */
function buildWorlds() {
  const river = 'M300 352 C254 404 336 430 284 482 C240 524 130 520 20 566';
  $('#artBlood').innerHTML = `
    <circle cx="372" cy="214" r="156" fill="var(--sun)"/>
    <circle cx="372" cy="214" r="74" fill="var(--sun-deep)" opacity=".38"/>
    <ellipse cx="318" cy="150" rx="40" ry="18" fill="#fff" opacity=".25" transform="rotate(-30 318 150)"/>
    <path id="redRiver" d="${river}" stroke="var(--sun)" stroke-width="30" fill="none" stroke-linecap="round"/>
    <path class="flowline" d="${river}" stroke="#fff" stroke-width="2.5" fill="none" stroke-dasharray="10 16" opacity=".8"/>
    ${[0, 1, 2, 3, 4, 5].map((i) => `<circle r="9" fill="var(--sun)" stroke="var(--ink)" stroke-width="2"><animateMotion dur="7s" begin="${-i * 1.15}s" repeatCount="indefinite"><mpath href="#redRiver"/></animateMotion></circle>`).join('')}
    <path d="M40 470 H250" stroke="var(--ink)" stroke-width="2"/>
    ${palm({ x: 132, y: 470, h: 300, lean: 0.12, fronds: 10, s: 0.74 })}
    ${[['A', 548, 92, -8], ['B', 556, 330, 6], ['AB', 210, 64, -4], ['O', 470, 420, 10]].map(([l, x, y, r]) => `<g class="stamp" transform="translate(${x} ${y}) rotate(${r})"><circle r="34" fill="var(--paper)" stroke="var(--ink)" stroke-width="2"/><text text-anchor="middle" dy="12" font-family="Fraunces Variable, serif" font-style="italic" font-size="${l.length > 1 ? 28 : 36}" fill="var(--ink)">${l}</text></g>`).join('')}`;

  // body as land: tree lungs, sun heart, hill liver, lake kidneys, river vessels
  const branch = (x, y, a, len, d) => {
    if (!d) return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${5 + (d % 2)}" fill="var(--leaf)" opacity=".9"/>`;
    const x2 = x + Math.cos(a) * len, y2 = y + Math.sin(a) * len;
    return `<path d="M${x.toFixed(1)} ${y.toFixed(1)} L${x2.toFixed(1)} ${y2.toFixed(1)}" stroke="var(--ink)" stroke-width="${d * 0.9}" stroke-linecap="round"/>` + branch(x2, y2, a - 0.45, len * 0.72, d - 1) + branch(x2, y2, a + 0.45, len * 0.72, d - 1);
  };
  $('#artBody').innerHTML = `
    <circle cx="300" cy="250" r="196" fill="var(--leaf)" opacity=".08"/>
    <path d="M40 540 H560" stroke="var(--ink)" stroke-width="2"/>
    <circle cx="300" cy="80" r="40" fill="none" stroke="var(--ink)" stroke-width="2.5"/>
    <path d="M280 120 L280 135 C250 140 225 145 212 160 C200 175 196 230 190 300 C188 318 194 326 202 322 C210 318 212 300 216 250 L226 200 L232 330 C236 420 240 480 246 540 L290 540 L296 360 L304 360 L310 540 L354 540 C360 480 364 420 368 330 L374 200 L384 250 C388 300 390 318 398 322 C406 326 412 318 410 300 C404 230 400 175 388 160 C375 145 350 140 320 135 L320 120" fill="var(--paper)" stroke="var(--ink)" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M300 150 V186" stroke="var(--ink)" stroke-width="4" stroke-linecap="round"/>
    ${branch(300, 186, Math.PI * 0.72, 26, 4)}${branch(300, 186, Math.PI * 0.28, 26, 4)}
    <path d="M308 236 C330 300 340 420 330 530 M292 236 C270 300 262 420 270 530 M300 226 C260 210 230 230 220 300 M300 226 C340 210 370 230 380 300" stroke="var(--sun)" stroke-width="1.8" fill="none" opacity=".7"/>
    <circle class="heartSun" cx="310" cy="228" r="15" fill="var(--sun)"/>
    <path d="M244 290 C250 262 286 252 334 262 C316 280 284 292 244 290Z" fill="var(--turmeric)"/>
    <ellipse cx="274" cy="312" rx="11" ry="17" fill="var(--river)"/><ellipse cx="326" cy="312" rx="11" ry="17" fill="var(--river)"/>
    <g class="notes" font-size="22" fill="var(--ink-2)">
      <path d="M326 226 C380 200 420 196 446 200" stroke="var(--ink-2)" stroke-width="1.3" fill="none" stroke-dasharray="3 4"/><text class="hand" x="452" y="206" data-n="n1"></text>
      <path d="M268 200 C220 170 170 160 140 166" stroke="var(--ink-2)" stroke-width="1.3" fill="none" stroke-dasharray="3 4"/><text class="hand" x="134" y="160" text-anchor="end" data-n="n2"></text>
      <path d="M250 280 C200 290 160 300 140 304" stroke="var(--ink-2)" stroke-width="1.3" fill="none" stroke-dasharray="3 4"/><text class="hand" x="134" y="310" text-anchor="end" data-n="n3"></text>
      <path d="M336 318 C380 340 420 350 446 352" stroke="var(--ink-2)" stroke-width="1.3" fill="none" stroke-dasharray="3 4"/><text class="hand" x="452" y="358" data-n="n4"></text>
    </g>`;
  gsap.to('#artBlood .flowline', { attr: { 'stroke-dashoffset': -260 }, duration: 6, repeat: -1, ease: 'none' });
  gsap.to('#artBody .heartSun', { attr: { r: 18 }, duration: 0.14, yoyo: true, repeat: -1, repeatDelay: 0.8, ease: 'power2.out' });
  document.querySelectorAll('#artBlood .stamp').forEach((s, i) => gsap.to(s, { y: i % 2 ? 6 : -6, duration: 2 + i * 0.3, yoyo: true, repeat: -1, ease: 'sine.inOut' }));
}
function paintNotes() {
  document.querySelectorAll('#artBody [data-n]').forEach((n) => (n.textContent = t(n.dataset.n)));
  document.querySelectorAll('#artBody .hand').forEach((n) => n.setAttribute('font-family', lang === 'te' ? 'Gurajada, serif' : 'Fraunces Variable, serif'));
  document.querySelectorAll('#artBody .hand').forEach((n) => n.setAttribute('font-style', lang === 'te' ? 'normal' : 'italic'));
  document.querySelectorAll('#artBody .hand').forEach((n) => n.setAttribute('font-size', lang === 'te' ? 26 : 19));
}

/* =================== Expanding world panels =================== */
const worlds = [...document.querySelectorAll('.world')];
function activate(w) {
  if (w.classList.contains('active')) return;
  worlds.forEach((x) => x.classList.toggle('active', x === w));
  sfx('tap');
  if (w.dataset.world === 'anatomy' && !reduceMotion) gsap.fromTo('#artBody .notes > *', { opacity: 0 }, { opacity: 1, duration: 0.5, stagger: 0.06, delay: 0.4 });
}
worlds.forEach((w) => {
  w.addEventListener('click', (e) => {
    if (!w.classList.contains('active')) {
      e.preventDefault();
      activate(w);
    }
  });
  if (matchMedia('(hover:hover)').matches) w.addEventListener('mouseenter', () => activate(w));
  w.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !w.classList.contains('active')) activate(w);
  });
});
document.querySelectorAll('[data-enter]').forEach((a) =>
  a.addEventListener('click', async (e) => {
    e.preventDefault();
    sfx('whoosh');
    const r = a.getBoundingClientRect();
    const color = getComputedStyle(a.closest('.world')).getPropertyValue('--c');
    await sunReveal(r.left + r.width / 2, r.top + r.height / 2, color, 0.7);
    try {
      sessionStorage.setItem('bio-arrive', color.trim());
    } catch (_) {}
    location.href = a.getAttribute('href');
  })
);
worlds[0].classList.add('active');

/* =================== Stage switching =================== */
function showWorlds(animate) {
  $('#hero').hidden = true;
  gsap.getTweensOf('#heroSvg *').forEach((tw) => tw.pause());
  $('#worlds').hidden = false;
  window.scrollTo(0, 0);
  if (animate) {
    sunOpen('var(--sun)');
    if (!reduceMotion) gsap.from('.world', { y: 60, rotate: (i) => (i ? 2 : -2), opacity: 0, duration: 1, stagger: 0.12, ease: 'power3.out', delay: 0.3 });
  }
}
function showHero() {
  $('#worlds').hidden = true;
  $('#hero').hidden = false;
  gsap.getTweensOf('#heroSvg *').forEach((tw) => tw.resume());
}
async function begin(x, y) {
  sfx('whoosh');
  await sunReveal(x, y, 'var(--sun)', 0.8);
  history.pushState({ w: 1 }, '', '#worlds');
  showWorlds(true);
  document.querySelectorAll('.sun-reveal').forEach((e, i, all) => i < all.length - 1 && e.remove());
  setTimeout(() => document.querySelectorAll('.sun-reveal').forEach((e) => e.remove()), 900);
}
$('#beginBtn').onclick = () => {
  const s = $('#sunDisc').getBoundingClientRect();
  begin(s.left + s.width / 2, s.top + s.height / 2);
};
$('#heroSvg').addEventListener('click', (e) => {
  if (e.target.id === 'sunDisc') begin(e.clientX, e.clientY);
});
$('#worldsBack').onclick = () => {
  sfx('tap');
  history.back();
};
addEventListener('popstate', () => (location.hash === '#worlds' ? showWorlds(false) : showHero()));

/* =================== Language, sound, progress =================== */
function paint() {
  applyI18n(document, t);
  $('#heroTitle').innerHTML = t('title')
    .split(/(<em>.*?<\/em>)/)
    .flatMap((part) => (part.startsWith('<em>') ? [part.replace('<em>', '<em class="w">')] : part.split(' ').filter(Boolean).map((w) => `<span class="w">${w}</span>`)))
    .join(' ');
  $('#langBtn').textContent = lang === 'te' ? 'English' : 'తెలుగు';
  $('#soundBtn').innerHTML = icon(soundOn() ? 'sound' : 'mute');
  document.title = t('brand') + ' – ZPHS Gurajanapalli';
  const p = getProgress();
  $('#progress').innerHTML =
    Object.entries(BADGES)
      .map(([id, b]) => `<span class="mini-badge ${p.badges.includes(id) ? '' : 'off'}" title="${b[lang]}">${icon(b.icon)}</span>`)
      .join('') + `<button class="btn ghost" id="badgesBtn" style="min-height:40px">${t('badges')}</button>`;
  $('#badgesBtn').onclick = showBadges;
  if (isOfflineSaved()) $('#offlineBtn span:last-child').textContent = t('savedBtn');
  fillIcons();
  paintNotes();
}
onLang(paint);
$('#langBtn').onclick = () => {
  sfx('tap');
  toggleLang();
};
$('#soundBtn').onclick = () => {
  setSound(!soundOn());
  sfx('tap');
  paint();
};
$('#offlineBtn').onclick = async () => {
  const label = $('#offlineBtn span:last-child');
  try {
    await saveOffline((d, n) => (label.textContent = t('saving', { p: Math.round((d / n) * 100) })));
    markOfflineSaved();
    label.textContent = t('savedBtn');
    toast(t('saved'), { kind: 'good', ms: 3500 });
    sfx('good');
  } catch (_) {
    toast(t('noOffline'), { kind: 'bad' });
    label.textContent = t('offline');
  }
};

buildHero();
buildWorlds();
paint();
animateHero();
if (location.hash === '#worlds') showWorlds(false);
else heroEntrance();
void dustRun;
