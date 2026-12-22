// Cuts one clip per script line from <folder>/source/full.mp3 into public/voice/<lang>/, using that folder's timings.json.
// Each cut sits in the middle of the pause between two lines, with a short fade so it never clicks.
// Usage: node cut.cjs [en|hi]   (English by default; hi cuts the Hindi recording in hindi-audio/)
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const lang = process.argv[2] || 'en';
const folder = { en: 'english-audio', hi: 'hindi-audio' }[lang];
if (!folder) throw new Error('usage: node cut.cjs [en|hi]');
const dir = path.join(__dirname, '..', folder);
const sil = JSON.parse(fs.readFileSync(path.join(dir, 'source', 'silences.json'), 'utf8')); // [start, end] pairs from ffmpeg silencedetect
const t = JSON.parse(fs.readFileSync(path.join(dir, 'timings.json'), 'utf8'));
const outDir = path.join(__dirname, '..', 'public', 'voice', lang);
fs.mkdirSync(outDir, { recursive: true });
const file = (key) => key.replace('+', '-pos').replace('−', '-neg') + '.mp3'; // same naming as clipUrl() in sound.js
let made = 0;
t.forEach((o) => {
  if (o.start === null) return console.log('skipped (not found in audio):', o.n, o.key);
  // before/after: the nearest heard sound outside this line (the previous line, or a spoken line number/heading)
  const prevEnd = o.before ?? 0;
  const nextStart = o.after ?? o.end + 1;
  // Cut inside the real silence next to the line: word timings from speech recognition can be a few
  // tenths of a second off, which lets the tail of a spoken line number leak into the clip.
  // the pause must end between the last heard sound before the line (e.g. its spoken number) and the line's first word
  const gapBefore = sil.filter(([x, y]) => y > prevEnd - 0.2 && y <= o.start + 0.35).at(-1);
  const gapAfter = sil.find(([x, y]) => x >= o.end - 0.35 && x < nextStart + 0.2);
  const a = gapBefore ? Math.max(gapBefore[0] + 0.02, gapBefore[1] - 0.3) : (prevEnd + o.start) / 2;
  const b = gapAfter ? Math.min(gapAfter[1], gapAfter[0] + 0.3) : (o.end + nextStart) / 2;
  if (!gapBefore || !gapAfter) console.log('no clear pause found around', o.n, o.key, gapBefore ? '' : 'start', gapAfter ? '' : 'end');
  const d = b - a;
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-ss', a.toFixed(3), '-t', d.toFixed(3), '-i', path.join(dir, 'source', 'full.mp3'),
    '-af', `afade=t=in:d=0.03,afade=t=out:st=${Math.max(0, d - 0.08).toFixed(3)}:d=0.08`, '-ac', '1', '-ar', '24000', '-b:a', '48k', path.join(outDir, file(o.key))]);
  made++;
});
console.log('clips made', made, 'of', t.length);
