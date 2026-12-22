// Word clean-up and spelling distance shared by align.cjs and verify.cjs.
// The script and the speech recogniser spell some Hindi sounds differently (ज़/ज, ँ/ं), so both are dropped to one form.
const NUM = { 'एक': '1', 'दो': '2', 'तीन': '3', 'चार': '4', 'पांच': '5', 'छह': '6', 'दस': '10', 'बीस': '20', 'तीस': '30', 'अठारह': '18', 'बहत्तर': '72' };
const norm = (w) => {
  const t = w.toLowerCase().normalize('NFC').replace(/\u093C/g, '').replace(/\u0901/g, '\u0902').replace(/[’']/g, '').replace(/[^a-z0-9\u0900-\u0963\u0966-\u097F]/g, '');
  return NUM[t] || t;
};
// Edit distance: how many letters must change to turn a into b.
const lev = (a, b) => {
  let p = [...Array(b.length + 1).keys()];
  for (let i = 1; i <= a.length; i++) {
    const c = [i];
    for (let j = 1; j <= b.length; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    p = c;
  }
  return p[b.length];
};
module.exports = { norm, lev };
