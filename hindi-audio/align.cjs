// Lines up the transcribed words (source/words.json) with the 218 script lines (lines.json),
// writes how well each line was heard into source/aligned.json (read by segment.cjs), the matched words into
// source/anchors.json, and a readable report of lines that did not match well.
// Usage: node align.cjs
const fs = require('fs');
const path = require('path');
const { norm, lev } = require('./text.cjs');
const here = (f) => path.join(__dirname, f);
const parts = JSON.parse(fs.readFileSync(here('lines.json'), 'utf8'));
const heard = JSON.parse(fs.readFileSync(here('source/words.json'), 'utf8'));

const lines = parts.flatMap((p) => p.lines);
const script = []; // { t, line }
let chars = 0; // running count of script letters, used to estimate where unheard lines fall
lines.forEach((l, i) => l.hi.replace(/\bAB\b/g, 'A B').split(/[\s\-–]+/).map(norm).filter(Boolean).forEach((t) => script.push({ t, line: i, c: (chars += t.length) })));
const said = heard.flatMap((w) => w.w.split(/[\s\-–]+|(?<=\d)(?=[a-z])/i).map(norm).filter(Boolean).map((t) => ({ t, s: w.s, e: w.e })));

// Two spellings of the same spoken word (लिवर/liver, ab/a): small edit distance or one is a prefix of the other.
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
const paired = new Array(n).fill(-1); // heard index for each script word, also when heard spelt differently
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
  // first and last heard word of the line, for the report (segment.cjs places the real breaks)
  const pr = idx.filter((x) => paired[x] >= 0).map((x) => paired[x]);
  const h0 = pr.length ? pr[0] : -1, h1 = pr.length ? pr.at(-1) : -1;
  return { n: l.n, key: l.key, hi: l.hi, start: h0 >= 0 ? said[h0].s : null, end: h1 >= 0 ? said[h1].e : null, score: +(hit.length / idx.length).toFixed(2), missing, extra: extra[k] };
});
fs.writeFileSync(here('source/aligned.json'), JSON.stringify(out, null, 1));
// Exactly matched words with their place in the script, for segment.cjs
fs.writeFileSync(here('source/anchors.json'), JSON.stringify({ lineEnds: lines.map((_, k) => script.filter((x) => x.line === k).at(-1).c), words: script.map((x, k) => (match[k] >= 0 ? { k, c0: x.c - x.t.length, c: x.c, line: x.line, s: said[match[k]].s, e: said[match[k]].e } : null)).filter(Boolean) }));
const bad = out.filter((o) => o.score < 0.6 || o.start === null || o.extra.length > 3);
let rep = `Matched ${out.filter((o) => o.start !== null).length} of ${out.length} lines. ${bad.length} lines need a look.\n\n`;
for (const o of bad) rep += `${o.n} [${o.key}] match ${Math.round(o.score * 100)}%  ${o.start ?? '-'}s to ${o.end ?? '-'}s\n  script: ${o.hi}\n  not heard: ${o.missing.join(' ') || '-'}\n  extra heard: ${o.extra.join(' ') || '-'}\n\n`;
fs.writeFileSync(here('ALIGNMENT-REPORT.txt'), rep);
console.log(rep.split('\n')[0]);
