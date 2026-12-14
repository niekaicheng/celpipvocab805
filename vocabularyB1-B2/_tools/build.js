// 在 vocabularyB1-B2 目录下运行：node _tools/build.js : src/dayNN.js (编辑用的源格式) → site2/data/dayNN.js (Day 1–4 页面使用的数据格式) + site2/dayNN.html + index
const fs = require('fs');
const CUR = JSON.parse(fs.readFileSync('_tools/curriculum.json', 'utf8'));
const head = fs.readFileSync('_tools/head.txt', 'utf8').replace(/<title>[\s\S]*?<\/title>/, '<title>CELPIP CLB 7 每日词汇 · Day __D__</title>');
function forms(w, extra) { const f = new Set([w]); if (!w.includes(' ')) { ['s','es','ed','d','ing','ly'].forEach(s => f.add(w + s)); if (/y$/.test(w)) { const b = w.slice(0,-1); ['ies','ied','ily'].forEach(s => f.add(b+s)); } if (/e$/.test(w)) { const b = w.slice(0,-1); f.add(b+'ing'); } if (/[^aeiou][aeiou][bdgmnprt]$/.test(w)) { const c = w.slice(-1); f.add(w+c+'ed'); f.add(w+c+'ing'); } } (extra||[]).forEach(x => f.add(x.toLowerCase())); return [...f]; }
const ready = [];
for (const c of CUR) {
  const n = String(c.day).padStart(2, '0'); const src = '_tools/src/day' + n + '.js';
  if (!fs.existsSync(src)) continue;
  global.window = {}; eval(fs.readFileSync(src, 'utf8')); const D = window.DAY_DATA;
  const lv = D.level === 'Story' ? '' : ' ' + D.level;
  const m = D.theme.match(/^(.*?)(（\d\/\d）)?$/);
  const theme = m[1] + lv + (m[2] || '');
  const layer = c.tier === 1 || D.level === 'B1' ? '第一层' : (D.level === 'Story' ? '第三层' : '第二层');
  const meta = { day: c.day, level: D.level, theme, themeEn: D.themeEn, subtitle: layer + (c.cat ? ' · 场景 ' + c.cat : '') + '：' + theme + ' 全 ' + D.words.length + ' 词' };
  const V = D.words.map((x, i) => ({ id: i + 1, word: x.word, pos: x.pos, ipa: x.ipa, zh: x.zh, en: x.def, collocations: x.col || [], example: x.ex, exampleZh: x.exZh, related: x.rel || [], stems: forms(x.word.toLowerCase(), x.forms), celpipNote: x.tip || '' }));
  const rx = V.map(v => new RegExp('\\b(' + v.stems.map(s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')\\b', 'i'));
  const P = D.passage.sentences.map((s, i) => ({ id: i + 1, en: s.en, zh: s.zh, words: V.filter((v, k) => rx[k].test(s.en)).map(v => v.word) }));
  const Q = D.questions.map((q, i) => ({ question: (i + 1) + '. ' + q.q, options: q.options, answer: q.answer, explanation: q.explain }));
  const out = '// CELPIP CLB 7 每日词汇 · Day ' + c.day + ' 内容数据（由 src/day' + n + '.js 生成，页面功能在 engine/day.js）\n' +
    'window.DAY_META = ' + JSON.stringify(meta, null, 2) + ';\n' +
    'const VOCAB_DATA = ' + JSON.stringify(V, null, 2) + ';\n' +
    'const PASSAGE_TITLE = ' + JSON.stringify(D.passage.title) + ';\n' +
    'const PASSAGE_TITLE_ZH = ' + JSON.stringify(D.passage.titleZh) + ';\n' +
    'const PASSAGE_DATA = ' + JSON.stringify(P, null, 2) + ';\n' +
    'const READING_QUIZ = ' + JSON.stringify(Q, null, 2) + ';\n';
  fs.writeFileSync('data/day' + n + '.js', out);
  fs.writeFileSync('day' + n + '.html', head.replace('__D__', c.day) + '  <link rel="stylesheet" href="engine/day.css" />\n</head>\n<body class="min-h-screen pb-36 antialiased">\n  <script src="data/day' + n + '.js"></script>\n  <script src="engine/day.js"></script>\n</body>\n</html>\n');
  ready.push(c.day);
}
// index
const OLD = [[1, 'celpip_clb_7_day_1_b1_16.html', '政府、法律、政策与公共管理', 'B1', 16, 'celpip_d1_16_v1'], [2, 'celpip_clb_7_day_2_b1.html', '工作、职业与商业管理', 'B1', 17, ''], [3, 'CELPIP_CLB7_Day3.html', '经济、金融与消费', 'B1', 13, 'celpip_d3_13_v1'], [4, 'celpip_clb_7_day_4_b1.html', '社区、社会关系与社会问题', 'B1', 18, '']];
const items = OLD.map(([d, f, t, l, c]) => ({ day: d, file: f, theme: t, level: l, count: c, stage: 1, ready: true, words: [] }))
  .concat(CUR.map(c => ({ day: c.day, file: 'day' + String(c.day).padStart(2, '0') + '.html', theme: c.theme, level: c.level, count: c.words.length, stage: c.level === 'B1' ? 1 : c.tier === 1 ? 2 : c.tier === 2 ? 3 : 4, ready: ready.includes(c.day), words: c.words.map(w => w[0]) })));
const STAGES = { 1: '阶段 1 · B1 核心词汇', 2: '阶段 2 · B2 实用词汇（CELPIP 核心生活与社会场景）', 3: '阶段 3 · 抽象概念与专业拓展', 4: '阶段 4 · 故事阅读词（低频）' };
let html = '';
for (const st of [1, 2, 3, 4]) {
  html += '<h2 class="text-base font-extrabold text-slate-900 mt-8 mb-3">' + STAGES[st] + '</h2><div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">';
  for (const d of items.filter(x => x.stage === st)) {
    const inner = '<div class="text-xs font-bold text-blue-700">Day ' + d.day + ' · ' + d.level + ' · ' + d.count + ' 词' + (d.ready ? '' : ' · 待生成') + '</div><div class="font-bold text-slate-900 mt-1">' + d.theme + '</div>' + (d.words.length ? '<div class="text-xs text-slate-500 mt-1 leading-relaxed">' + d.words.join(', ') + '</div>' : '');
    html += d.ready ? '<a href="' + d.file + '" class="block bg-white border border-slate-200 rounded-2xl p-4 hover:border-blue-400 hover:shadow-md transition">' + inner + '</a>' : '<div class="bg-white border border-slate-200 rounded-2xl p-4 opacity-50">' + inner + '</div>';
  }
  html += '</div>';
}
const total = items.reduce((a, b) => a + b.count, 0);
fs.writeFileSync('index.html', head.replace('Day __D__', '目录') + '  <link rel="stylesheet" href="engine/day.css" />\n</head>\n<body class="min-h-screen pb-20 antialiased">\n<header class="bg-white/95 backdrop-blur border-b border-slate-200 sticky top-0 z-30 shadow-sm"><div class="max-w-5xl mx-auto px-4 sm:px-6 py-4"><a href="../index.html" class="float-right text-xs font-semibold text-slate-600 hover:text-slate-900 mt-1">← Maple Harbour</a><span class="px-2.5 py-0.5 text-xs font-semibold rounded-full bg-blue-50 text-blue-800 border border-blue-200">CELPIP CLB 7</span><h1 class="text-xl sm:text-2xl font-extrabold text-slate-900 mt-1.5 tracking-tight">每日词汇 · 目录</h1><p class="text-xs sm:text-sm text-slate-500 mt-0.5">共 ' + items.length + ' 天 · ' + total + ' 词 · 已生成 ' + items.filter(x => x.ready).length + ' 天</p></div></header>\n<main class="max-w-5xl mx-auto px-4 sm:px-6">' + html + '</main>\n</body>\n</html>\n');
console.log('built days', ready.join(','));
