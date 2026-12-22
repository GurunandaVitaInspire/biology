// Finds stretches the first transcription skipped (no words for over 1.5 s while the voice keeps talking) or looped on
// (one "word" stretched over seconds), widens each to the nearest pauses, and writes them to source/redo.json
// in pieces of at most 28 s for retranscribe.py.
// Usage: node find-skips.cjs   (reads source/words-first.json if it exists, else source/words.json)
const fs = require('fs');
const path = require('path');
const src = (f) => path.join(__dirname, 'source', f);
const w = JSON.parse(fs.readFileSync(fs.existsSync(src('words-first.json')) ? src('words-first.json') : src('words.json'), 'utf8'));
const sil = JSON.parse(fs.readFileSync(src('silences.json'), 'utf8'));
const end = sil.at(-1)[1];
const bad = [];
for (let i = 1; i < w.length; i++) if (w[i].s - w[i - 1].e > 1.5) bad.push([w[i - 1].e, w[i].s]);
for (const x of w) if (x.e - x.s > 2.5) bad.push([x.s, x.e]);
bad.sort((a, b) => a[0] - b[0]);
const P = sil.filter(([x, y]) => y - x >= 0.25).map(([x, y]) => (x + y) / 2); // sentence pauses are safe cut points
const wide = bad.map(([a, b]) => [P.filter((p) => p <= a - 1).at(-1) ?? 0, P.find((p) => p >= b + 1) ?? end]);
const merged = [];
for (const r of wide) {
  const l = merged.at(-1);
  if (l && r[0] <= l[1]) l[1] = Math.max(l[1], r[1]);
  else merged.push([...r]);
}
const pieces = [];
for (const [a, b] of merged) {
  let s = a;
  while (b - s > 28) {
    const cut = P.filter((p) => p > s + 5 && p <= s + 28).at(-1) ?? s + 28;
    pieces.push([s, cut]);
    s = cut;
  }
  pieces.push([s, b]);
}
fs.writeFileSync(src('redo.json'), JSON.stringify(pieces.map(([a, b]) => [+a.toFixed(3), +b.toFixed(3)])));
console.log('stretches', merged.length, 'pieces', pieces.length, 'audio', pieces.reduce((t, [a, b]) => t + b - a, 0).toFixed(0) + 's');
