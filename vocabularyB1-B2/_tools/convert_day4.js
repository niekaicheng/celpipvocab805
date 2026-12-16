// Day 4 was a stand-alone page without the MP4/MP3 export. This turns its content into the shared engine format
// (data/day04.js + day04.html), like Day 5-40, so it gets every engine feature. Run once: node _tools/convert_day4.js
const fs = require('fs');
const s = fs.readFileSync('celpip_clb_7_day_4_b1.html', 'utf8');
const grab = n => { const i = s.indexOf('const ' + n + ' = '); const j = s.indexOf('];', i); return eval(s.slice(i + ('const ' + n + ' = ').length, j + 1)); };
const V0 = grab('VOCAB_DATA'), Q0 = grab('PASSAGE_QUESTIONS');
function forms(w, extra) { const f = new Set([w]); if (!w.includes(' ')) { ['s','es','ed','d','ing','ly'].forEach(x => f.add(w + x)); if (/y$/.test(w)) { const b = w.slice(0,-1); ['ies','ied','ily'].forEach(x => f.add(b+x)); } if (/e$/.test(w)) f.add(w.slice(0,-1) + 'ing'); } (extra||[]).forEach(x => f.add(x.toLowerCase())); return [...f]; }
const V = V0.map((x, i) => ({ id: i + 1, word: x.word, pos: x.pos, ipa: x.ipa, zh: x.zh, en: x.enDef, collocations: x.collocations || [], example: x.example, exampleZh: x.exampleZh, related: x.related || [], stems: forms(x.word.toLowerCase(), x.forms), celpipNote: x.tip || '', freq: (fs.existsSync('_tools/freq.json') ? JSON.parse(fs.readFileSync('_tools/freq.json','utf8')) : {})[x.word] || null }));
const S = [
 ["In a country that values diversity as much as Canada, managing local community affairs often requires patient dialogue among residents from different walks of life.", "在加拿大这样重视多元化的国家，处理当地社区事务往往需要来自各行各业的居民耐心对话。"],
 ["Last Tuesday, the Riverside County Residents' Association hosted an open town hall meeting to discuss a widely debated and somewhat controversial proposal: converting a vacant warehouse into a contemporary multi-purpose cultural and youth centre.", "上周二，河畔县居民协会举办了一场公开的市民大会，讨论一项争论很多、颇有争议的提案：把一座闲置仓库改建成现代化的多功能文化与青年活动中心。"],
 ["At the start of the evening, representatives from minority groups and local religious organizations shared their perspectives.", "会议开始时，少数族裔团体和当地宗教组织的代表分享了各自的看法。"],
 ["While many agreed that the site was physically attractive, several conservative taxpayers worried about long-term maintenance costs and questioned whether the plan was truly the most ideal option.", "虽然许多人认为这个场地本身很有吸引力，但几位立场保守的纳税人担心长期维护成本，并质疑这个方案是否真的是最理想的选择。"],
 ["A respected local veteran then stepped up to the microphone, reminding everyone that social justice means ensuring every resident—whether a senior citizen or a minor—has equal access to safe public spaces.", "随后，一位受人尊敬的本地退伍军人走到话筒前，提醒大家：社会公正意味着确保每位居民——无论是老人还是未成年人——都能平等地使用安全的公共空间。"],
 ["He added that overcoming any form of racial misunderstanding is essential for building trust across the neighbourhood.", "他还说，消除任何形式的种族误解，对于在整个社区建立信任至关重要。"],
 ["After listening to numerous constructive suggestions, the committee emphasized the need to draw a clear distinction between urgent infrastructure repairs and long-term cultural investments.", "在听取了众多建设性建议之后，委员会强调，必须把紧急的基础设施维修和长期的文化投资明确区分开来。"],
 ["Ultimately, through mutual respect and calm negotiation, the group reached a compromise: the revised plan kept the core youth and senior rooms while trimming decorative expenses, earning warm applause from the entire hall.", "最终，通过相互尊重和冷静协商，大家达成了妥协：修订后的方案保留了核心的青年和长者活动室，同时削减了装饰开支，赢得了全场热烈的掌声。"],
];
const rx = V.map(v => new RegExp('\\b(' + v.stems.map(x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')\\b', 'i'));
const P = S.map(([en, zh], i) => ({ id: i + 1, en, zh, words: V.filter((v, k) => rx[k].test(en)).map(v => v.word) }));
const missing = V.filter(v => !P.some(p => p.words.includes(v.word))).map(v => v.word);
if (missing.length) console.log('WARNING not in passage:', missing);
const Q = Q0.map(q => ({ question: q.q, options: q.options, answer: q.answer, explanation: q.explanation }));
const meta = { day: 4, level: 'B1', theme: '社区、社会关系与社会问题 B1', themeEn: 'Community & Society', subtitle: '第一层：社区、社会关系与社会问题 B1 全 ' + V.length + ' 词' };
fs.writeFileSync('data/day04.js', '// CELPIP CLB 7 每日词汇 · Day 4 内容数据（由 _tools/convert_day4.js 从 celpip_clb_7_day_4_b1.html 转换，页面功能在 engine/day.js）\n' +
  'window.DAY_META = ' + JSON.stringify(meta, null, 2) + ';\n' + 'const VOCAB_DATA = ' + JSON.stringify(V, null, 2) + ';\n' +
  'const PASSAGE_TITLE = ' + JSON.stringify('A Town Hall on the Old Warehouse') + ';\n' + 'const PASSAGE_TITLE_ZH = ' + JSON.stringify('关于旧仓库的市民大会') + ';\n' +
  'const PASSAGE_DATA = ' + JSON.stringify(P, null, 2) + ';\n' + 'const READING_QUIZ = ' + JSON.stringify(Q, null, 2) + ';\n');
const shell = fs.readFileSync('day05.html', 'utf8').replace('Day 5', 'Day 4').replace('data/day05.js', 'data/day04.js');
fs.writeFileSync('day04.html', shell);
console.log('day04.html written:', V.length, 'words,', P.length, 'sentences,', Q.length, 'questions');
