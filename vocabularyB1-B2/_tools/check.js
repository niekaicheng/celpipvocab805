// node check.js site/data/day05.js ... : checks each word's example and the passage
const fs = require('fs');
function forms(w, extra) { const f = new Set([w]); if (!w.includes(' ')) { ['s','es','ed','d','ing','ly'].forEach(s => f.add(w + s)); if (/y$/.test(w)) { const b = w.slice(0,-1); ['ies','ied','ily'].forEach(s => f.add(b+s)); } if (/e$/.test(w)) { const b = w.slice(0,-1); f.add(b+'ing'); f.add(b+'ion'); } if (/[^aeiou][aeiou][bdgmnprt]$/.test(w)) { const c = w.slice(-1); f.add(w+c+'ed'); f.add(w+c+'ing'); } } (extra||[]).forEach(x => f.add(x.toLowerCase())); return [...f]; }
let bad = 0;
for (const file of process.argv.slice(2)) {
  global.window = {}; eval(fs.readFileSync(file, 'utf8')); const D = window.DAY_DATA;
  const text = D.passage.sentences.map(s => s.en).join(' ');
  const probs = [];
  D.words.forEach(x => {
    for (const k of ['word','pos','ipa','zh','def','ex','exZh']) if (!x[k]) probs.push(x.word + ' missing ' + k);
    const rx = new RegExp('\\b(' + forms(x.word.toLowerCase(), x.forms).join('|') + ')\\b', 'i');
    if (!rx.test(x.ex)) probs.push(x.word + ': not in example');
    if (!rx.test(text)) probs.push(x.word + ': not in passage');
  });
  (D.questions || []).forEach((q, i) => { if (!(q.answer >= 0 && q.answer < q.options.length)) probs.push('question ' + (i+1) + ' answer'); });
  D.passage.sentences.forEach((s, i) => { if (!s.zh) probs.push('sentence ' + (i+1) + ' no zh'); });
  console.log('Day ' + D.day + ': ' + D.words.length + ' words, ' + D.passage.sentences.length + ' sentences, ' + (D.questions||[]).length + ' questions' + (probs.length ? '  PROBLEMS: ' + probs.join('; ') : '  OK'));
  bad += probs.length;
}
process.exit(bad ? 1 : 0);
