// Builds the English recording script: same clip keys and order as the Telugu recording.
const fs = require('fs');
const path = require('path');
const parts = require('../telugu-audio/lines.json');
const S = require('./script-en.cjs');
const TITLES = { '01': 'The four organs', '03': 'Inside the heart and lungs', '04': 'Inside the liver and kidney', '07': 'Blood: introductions, transfusion test and typing detective', '08': 'Blood: who gives to whom' };
let txt = 'BIO EXPLORER: ENGLISH NARRATION SCRIPT\n\nEach numbered paragraph is one audio clip. Read them in order.\nClean text for each part, without numbers, is in the paste folder.\n';
const out = [];
let total = 0;
for (const p of parts) {
  const title = TITLES[p.part] || p.title;
  txt += `\n\nPART ${p.part}: ${title}\n`;
  const lines = p.lines.map((l) => {
    const en = S[l.key];
    if (!en) throw new Error('no English text for ' + l.key);
    if (/[+−=]/.test(en)) throw new Error('unspeakable symbol in ' + l.key);
    txt += `\n${l.n}. ${en}\n`;
    total++;
    return { n: l.n, key: l.key, en };
  });
  fs.writeFileSync(path.join(__dirname, 'paste', `part-${p.part}.txt`), lines.map((l) => l.en).join('\n\n') + '\n');
  out.push({ part: p.part, title, lines });
}
fs.writeFileSync(path.join(__dirname, 'ENGLISH-SCRIPT.txt'), txt);
fs.writeFileSync(path.join(__dirname, 'lines.json'), JSON.stringify(out, null, 1));
console.assert(total === 218, 'expected 218 lines, got ' + total);
console.log('lines', total);
