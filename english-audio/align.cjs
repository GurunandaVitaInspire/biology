// Lines up the transcribed words (source/words.json) with the 218 script lines (lines.json),
// writes start/end times into timings.json and a readable report of lines that did not match well.
// Usage: node align.cjs
const fs = require('fs');
const path = require('path');
const here = (f) => path.join(__dirname, f);
const parts = JSON.parse(fs.readFileSync(here('lines.json'), 'utf8'));
const heard = JSON.parse(fs.readFileSync(here('source/words.json'), 'utf8'));

const NUM = { zero: '0', one: '1', two: '2', three: '3', four: '4', five: '5', six: '6', seven: '7', eight: '8', nine: '9', ten: '10', eleven: '11', eighteen: '18', thirty: '30', seventytwo: '72', zero: '0', oh: '0' };
const norm = (w) => {
  const t = w.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]/g, '');
  return NUM[t] || t;
};
const lines = parts.flatMap((p) => p.lines);
const script = []; // { t, line }
lines.forEach((l, i) => l.en.replace(/\bAB\b/g, 'A B').split(/[\s\-–]+/).map(norm).filter(Boolean).forEach((t) => script.push({ t, line: i })));
// whisper sometimes splits "you'll" into "you" + "'ll": glue those back
const glued = [];
for (const w of heard) /^['’]/.test(w.w) && glued.length ? (glued.at(-1).w += w.w, glued.at(-1).e = w.e) : glued.push({ ...w });
const said = glued.flatMap((w) => w.w.split(/[\s\-–]+|(?<=\d)(?=[a-z])/i).map(norm).filter(Boolean).map((t) => ({ t, s: w.s, e: w.e })));

// Two spellings of the same spoken word (kava/cava, ab/a): small edit distance or one is a prefix of the other.
const lev = (a, b) => {
  let p = [...Array(b.length + 1).keys()];
  for (let i = 1; i <= a.length; i++) {
    const c = [i];
    for (let j = 1; j <= b.length; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    p = c;
  }
  return p[b.length];
};
const similar = (a, b) => !/\d/.test(a + b) && (a.startsWith(b) || b.startsWith(a) || lev(a, b) <= Math.floor(Math.max(a.length, b.length) / 3));
// Global alignment (edit distance) between script words and heard words. Unlike words never pair up (cost 2 = skip both).
const n = script.length, m = said.length, W = m + 1;
const back = new Uint8Array((n + 1) * W); // 1 diag, 2 up (script word not heard), 3 left (extra heard word)
let prev = new Int32Array(W), cur = new Int32Array(W);
for (let j = 0; j <= m; j++) { prev[j] = j; back[j] = 3; }
for (let i = 1; i <= n; i++) {
  cur[0] = i; back[i * W] = 2;
  const a = script[i - 1].t;
  for (let j = 1; j <= m; j++) {
    const d = prev[j - 1] + (a === said[j - 1].t ? 0 : similar(a, said[j - 1].t) ? 1 : 2), u = prev[j] + 1, l = cur[j - 1] + 1;
    if (d <= u && d <= l) { cur[j] = d; back[i * W + j] = 1; } else if (u <= l) { cur[j] = u; back[i * W + j] = 2; } else { cur[j] = l; back[i * W + j] = 3; }
  }
  [prev, cur] = [cur, prev];
}
const match = new Array(n).fill(-1); // heard index for each exactly matched script word
const paired = new Array(n).fill(-1); // heard index for each script word, also when heard spelt differently (kava/cava)
const extra = lines.map(() => []); // heard words that are not in the script, per nearest line
let i = n, j = m, lastLine = lines.length - 1;
while (i > 0 || j > 0) {
  const b = back[i * W + j];
  if (b === 1) { paired[i - 1] = j - 1; if (script[i - 1].t === said[j - 1].t) match[i - 1] = j - 1; lastLine = script[i - 1].line; i--; j--; }
  else if (b === 2) { lastLine = script[i - 1].line; i--; }
  else { extra[lastLine].unshift(said[j - 1].t); j--; }
}

const out = lines.map((l, k) => {
  const idx = script.map((s, x) => (s.line === k ? x : -1)).filter((x) => x >= 0);
  const hit = idx.filter((x) => match[x] >= 0);
  const missing = idx.filter((x) => match[x] < 0).map((x) => script[x].t);
  // pause around the line: end of whatever was heard just before it (often the spoken line number) and start of what follows
  const pr = idx.filter((x) => paired[x] >= 0).map((x) => paired[x]);
  const h0 = pr.length ? pr[0] : -1, h1 = pr.length ? pr.at(-1) : -1;
  const before = h0 > 0 ? said[h0 - 1].e : 0, after = h1 >= 0 && h1 < m - 1 ? said[h1 + 1].s : null;
  return { n: l.n, key: l.key, en: l.en, before, after, start: h0 >= 0 ? said[h0].s : null, end: h1 >= 0 ? said[h1].e : null, score: +(hit.length / idx.length).toFixed(2), missing, extra: extra[k] };
});
fs.writeFileSync(here('timings.json'), JSON.stringify(out, null, 1));
const bad = out.filter((o) => o.score < 0.9 || o.start === null || o.extra.length > 3);
let rep = `Matched ${out.filter((o) => o.start !== null).length} of ${out.length} lines. ${bad.length} lines need a look.\n\n`;
for (const o of bad) rep += `${o.n} [${o.key}] match ${Math.round(o.score * 100)}%  ${o.start ?? '-'}s to ${o.end ?? '-'}s\n  script: ${o.en}\n  not heard: ${o.missing.join(' ') || '-'}\n  extra heard: ${o.extra.join(' ') || '-'}\n\n`;
fs.writeFileSync(here('ALIGNMENT-REPORT.txt'), rep);
console.log(rep.split('\n')[0]);
