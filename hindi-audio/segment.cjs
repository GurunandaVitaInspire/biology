// Places the 217 breaks between the 218 lines on real pauses in the recording, and writes timings.json for cut.cjs.
// The speech recogniser skipped some stretches of the Hindi audio, so matched words alone leave gaps. Every break
// between two well-heard lines sits on a pause of at least half a second, while pauses inside a line are mostly
// shorter. So each break goes on the pause that best fits both where the heard words say it should be (estimated
// from text length where words were not heard) and a long pause.
// Usage: node align.cjs && node segment.cjs && node ../english-audio/cut.cjs hi
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const here = (f) => path.join(__dirname, f);
const read = (f) => JSON.parse(fs.readFileSync(here(f), 'utf8'));
const sil = read('source/silences.json');
const { lineEnds, words } = read('source/anchors.json');
const lines = read('source/aligned.json'); // from align.cjs: one entry per line, with how well it was heard
const dur = +execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', here('source/full.mp3')]).toString();

// trust a matched word only when its neighbour in the script matched too (a lone "है" can pair with the wrong one)
const ok = words.filter((w, i) => words[i - 1]?.k === w.k - 1 || words[i + 1]?.k === w.k + 1);
const rate = (ok.at(-1).c - ok[0].c0) / (ok.at(-1).e - ok[0].s); // letters per second

// expected time and uncertainty of the break that follows script letter C
function expect(C) {
  let lo = 0, hi = ok.length;
  while (lo < hi) { const m = (lo + hi) >> 1; if (ok[m].c <= C) lo = m + 1; else hi = m; }
  const L = ok[lo - 1], R = ok[lo];
  if (!L) return { E: R.s - (R.c0 - C) / rate, sd: 0.4 + (0.3 * (R.c0 - C)) / rate };
  if (!R) return { E: L.e + (C - L.c) / rate, sd: 0.4 + (0.3 * (C - L.c)) / rate };
  if (R.c0 <= L.c) return { E: (L.e + R.s) / 2, sd: 0.4 + (R.s - L.e) / 2 };
  const f = (C - L.c) / (R.c0 - L.c);
  return { E: L.e + f * (R.s - L.e), sd: 0.4 + (0.3 * Math.min(C - L.c, R.c0 - C)) / rate };
}
const want = lineEnds.slice(0, -1).map(expect);
const pen = (d) => (d >= 0.5 ? 0 : d >= 0.45 ? 1 : d >= 0.35 ? 4 : d >= 0.25 ? 9 : 16);
const cands = sil.filter(([x, y]) => x > 0.5 && y < dur - 0.05); // not the lead-in or tail silence
const cost = (i, j) => {
  const [x, y] = cands[j];
  return ((((x + y) / 2 - want[i].E) / want[i].sd) ** 2) + pen(y - x);
};

// best increasing choice of one pause per break
const B = want.length, J = cands.length;
let prev = new Float64Array(J).fill(Infinity);
const from = [];
for (let i = 0; i < B; i++) {
  const cur = new Float64Array(J).fill(Infinity), arg = new Int32Array(J).fill(-1);
  let best = i === 0 ? 0 : Infinity, bestJ = -1;
  for (let j = 0; j < J; j++) {
    if (i > 0 && j > 0 && prev[j - 1] < best) { best = prev[j - 1]; bestJ = j - 1; }
    if (best < Infinity) { cur[j] = best + cost(i, j); arg[j] = bestJ; }
  }
  from.push(arg);
  prev = cur;
}
let j = prev.indexOf(Math.min(...prev));
const pick = [];
for (let i = B - 1; i >= 0; i--) { pick[i] = cands[j]; j = from[i][j]; }

const firstSpeech = sil[0][0] < 0.05 ? sil[0][1] : 0;
const lastSpeech = sil.at(-1)[1] > dur - 0.05 ? sil.at(-1)[0] : dur;
const out = lines.map((o, i) => {
  const sb = pick[i - 1], sa = pick[i];
  return { n: o.n, key: o.key, hi: o.hi, before: sb ? sb[0] : 0, start: sb ? sb[1] : firstSpeech, end: sa ? sa[0] : lastSpeech, after: sa ? sa[1] : dur, heardScore: o.score };
});

// checks: short pause chosen, pause far from where the words put it, or a reliably heard word landing in another clip
let rep = '';
pick.forEach((p, i) => {
  const d = p[1] - p[0], off = (p[0] + p[1]) / 2 - want[i].E;
  if (d < 0.45 || Math.abs(off) > 2 * want[i].sd) rep += `break after ${out[i].n} [${out[i].key}]: pause ${d.toFixed(2)}s at ${p[0].toFixed(2)}s, ${off.toFixed(1)}s from expected (±${want[i].sd.toFixed(1)}s)\n`;
});
for (const w of ok) {
  const o = out[w.line];
  if (w.s < o.before - 0.3 || w.e > o.after + 0.3) rep += `heard word of ${o.n} [${o.key}] at ${w.s}s falls outside its clip ${o.start.toFixed(2)}s to ${o.end.toFixed(2)}s\n`;
}
out.forEach((o, i) => {
  const r = ((o.end - o.start) * rate) / (lineEnds[i] - (lineEnds[i - 1] || 0));
  if (r < 0.6 || r > 1.6) rep += `${o.n} [${o.key}] is ${(o.end - o.start).toFixed(1)}s long, ${r.toFixed(2)} times what its text length suggests\n`;
});
fs.writeFileSync(here('timings.json'), JSON.stringify(out, null, 1));
fs.writeFileSync(here('SEGMENT-REPORT.txt'), (rep || 'Every break sits on a long pause where the words expect it.\n'));
console.log('breaks', pick.length, 'of', B, '| short pauses used', pick.filter((p) => p[1] - p[0] < 0.45).length, '| report lines', rep.split('\n').filter(Boolean).length);
console.assert(pick.length === 217 && pick.every((p, i) => !i || p[0] > pick[i - 1][1]), 'breaks must be 217 and in order');
