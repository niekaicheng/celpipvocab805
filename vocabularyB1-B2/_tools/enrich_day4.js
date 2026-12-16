// Day 4 的数据不是由 build.js 生成的：把 _tools/enrich.json 的近义词 / 易混淆词 / 固定词组加进 data/day04.js
const fs = require('fs');
const E = JSON.parse(fs.readFileSync('_tools/enrich.json', 'utf8'));
let s = fs.readFileSync('data/day04.js', 'utf8');
const m = s.match(/const VOCAB_DATA = (\[[\s\S]*?\]);\n/);
const V = eval(m[1]);
V.forEach(v => { const e = E[v.word] || {}; v.syn = e.syn || []; v.conf = e.conf || []; v.phr = e.phr || []; });
s = s.replace(m[0], 'const VOCAB_DATA = ' + JSON.stringify(V, null, 2) + ';\n');
fs.writeFileSync('data/day04.js', s);
console.log('day04:', V.filter(v => v.syn.length).length, '/', V.length, 'words enriched');
