// Builds the Hindi recording script: same clip keys and order as the English and Telugu recordings.
// HINDI-SCRIPT.txt is only the spoken words, one clip per paragraph, so it can be read or pasted straight into a voice tool.
const fs = require('fs');
const path = require('path');
const parts = require('../english-audio/lines.json');
const S = require('./script-hi.cjs');
const out = [];
const spoken = [];
for (const p of parts) {
  const lines = p.lines.map((l) => {
    const hi = S[l.key];
    if (!hi) throw new Error('no Hindi text for ' + l.key);
    if (/[+−=]|\d(?!D)/.test(hi)) throw new Error('unspeakable symbol or digit in ' + l.key);
    spoken.push(hi);
    return { n: l.n, key: l.key, hi };
  });
  out.push({ part: p.part, title: p.title, lines });
}
fs.writeFileSync(path.join(__dirname, 'HINDI-SCRIPT.txt'), spoken.join('\n\n') + '\n');
fs.writeFileSync(path.join(__dirname, 'lines.json'), JSON.stringify(out, null, 1));
console.assert(spoken.length === 218, 'expected 218 lines, got ' + spoken.length);
console.log('lines', spoken.length, 'words', spoken.join(' ').split(/\s+/).length);
