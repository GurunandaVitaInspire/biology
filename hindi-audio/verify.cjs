// Checks every clip's edges against the transcript: the words heard just inside the clip's start and end must be
// the first and last words of its script line. Catches clips that start mid-sentence or carry the next line's words.
// Usage: node verify.cjs   (after cutting the clips)
const fs = require('fs');
const path = require('path');
const read = (f) => JSON.parse(fs.readFileSync(path.join(__dirname, f), 'utf8'));
const t = read('timings.json');
const heard = read('source/words.json');
const { norm, lev } = require('./text.cjs');
const like = (a, b) => a && b && (a === b || lev(a, b) <= Math.max(1, Math.floor(Math.max(a.length, b.length) / 3)));
const hit = (xs, ys) => xs.some((x) => ys.some((y) => like(x, y)));
let bad = 0;
for (const o of t) {
  const words = o.hi.split(/[\s\-–]+/).map(norm).filter(Boolean);
  // a word belongs to the clip by its middle: the recogniser often stamps starts early
  const inClip = heard.filter((w) => (w.s + w.e) / 2 >= o.start - 0.15 && (w.s + w.e) / 2 <= o.end + 0.15).flatMap((w) => w.w.split(/[\s\-–]+/).map(norm).filter(Boolean));
  const okStart = hit(words.slice(0, 3), inClip.slice(0, 3));
  const okEnd = hit(words.slice(-3), inClip.slice(-3));
  if (!okStart || !okEnd) {
    bad++;
    console.log(`${o.n} [${o.key}] ${okStart ? '' : 'START '}${okEnd ? '' : 'END'}\n  script: ${words.slice(0, 4).join(' ')} … ${words.slice(-4).join(' ')}\n  heard:  ${inClip.slice(0, 4).join(' ')} … ${inClip.slice(-4).join(' ')}`);
  }
}
console.log(`${t.length - bad} of ${t.length} clips start and end on their own words`);
