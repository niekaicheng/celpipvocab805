// 把 40 天每日词汇里、只出现在 Tidelight 正文但没标成目标词的 51 个词，补标为 Tidelight 对应章节的目标词。
// 只往 PASSAGES[].vocab 里加词条，不改正文（Tidelight 只加不改）。
// 用法：在项目根目录 D:\games\celpipvocab805 运行  node _source\tmp\add_tidelight_targets.js
// 会先把 index.html 备份到 _to_delete\index_before_add51.html
const fs = require('fs'), path = require('path');
const ROOT = process.argv[2] || process.cwd();
const W = [{"w": "aground", "day": 18, "zh": "adv. 搁浅地, 地面上"}, {"w": "badge", "day": 33, "zh": "n. 徽章, 标记；[计] 标记"}, {"w": "boardwalk", "day": 18, "zh": "n. 木板路, 木板铺成的散步道"}, {"w": "boyhood", "day": 39, "zh": "n. 少年时代"}, {"w": "broth", "day": 40, "zh": "n. 原汁清汤, 肉汤；[医] 肉汤(培养基)"}, {"w": "burly", "day": 39, "zh": "a. 结实的, 粗壮的, 率直的"}, {"w": "camel", "day": 30, "zh": "n. 骆驼, 打捞浮筒"}, {"w": "cellar", "day": 39, "zh": "n. 地窖, 地下室, 藏酒"}, {"w": "clung", "day": 39, "zh": "cling的过去式和过去分词"}, {"w": "crate", "day": 33, "zh": "n. 板条箱, 装货箱；[建] 篓, 筐"}, {"w": "crest", "day": 39, "zh": "n. 冠, 饰毛, 头盔的顶部；vi. 到达绝顶；vt. 加以顶饰"}, {"w": "disinfectant", "day": 33, "zh": "a. 消毒的, 杀菌的；n. 消毒剂, 杀菌剂"}, {"w": "dusk", "day": 39, "zh": "n. 薄暮, 傍晚, 黄昏；a. 微暗的；v. (使)微暗"}, {"w": "excellence", "day": 40, "zh": "n. 优秀, 卓越, 优点"}, {"w": "exempt", "day": 40, "zh": "n. 免税者, 被免除义务者；a. 免除的；vt. 使免除, 豁免"}, {"w": "forearm", "day": 39, "zh": "n. 前臂；vt. 预先武装, 准备"}, {"w": "frail", "day": 39, "zh": "a. 脆弱的, 虚弱的, 意志薄弱的；n. 少女, 少妇, 灯心草篓"}, {"w": "frontal", "day": 40, "zh": "a. 前面的, 正面的, 额的；n. 额骨, 祭坛(前面的)帏帘, (建筑物的)"}, {"w": "gust", "day": 40, "zh": "n. 突然一阵, 趣味, 爱好"}, {"w": "headset", "day": 33, "zh": "n. (一副)耳机；[电] 头载机组"}, {"w": "heron", "day": 30, "zh": "n. 鹭"}, {"w": "hiss", "day": 40, "zh": "n. 嘘声, 嘶嘶声；vi. 发出嘘声, 发嘶嘶声；vt. 发嘶嘶声表示"}, {"w": "hoarding", "day": 40, "zh": "n. 贮藏, 积蓄, 囤积, 临时围墙；[经] 囤积"}, {"w": "hologram", "day": 33, "zh": "n. 全息照相图；[计] 全息照相, 全息图"}, {"w": "knelt", "day": 39, "zh": "v. 跪下（kneel的过去式）"}, {"w": "lapel", "day": 33, "zh": "n. 翻领"}, {"w": "laundromat", "day": 18, "zh": "n. 自助洗衣店, 自动洗衣店"}, {"w": "maglev", "day": 40, "zh": "n. & adj.磁力悬浮火车(的)"}, {"w": "mudguard", "day": 33, "zh": "n. 挡泥板"}, {"w": "murk", "day": 39, "zh": "a. 暗的, 阴沉的；n. 黝暗, 阴沉"}, {"w": "obedience", "day": 40, "zh": "n. 服从, 顺从, 忠实；[法] 服从, 顺从, 遵从"}, {"w": "plaster", "day": 33, "zh": "n. 石膏, 灰泥, 安慰(缓解)用品, 膏药；vt. 涂以灰泥, 敷以膏药, "}, {"w": "plaza", "day": 18, "zh": "n. 广场, 市场, 购物区"}, {"w": "probation", "day": 40, "zh": "n. 鉴定, 查验, 证明, 试用, 察看, 缓刑；[医] 审辨, 试验, 鉴定"}, {"w": "quartet", "day": 39, "zh": "n. 四重奏；[计] 四位字节"}, {"w": "reconciliation", "day": 40, "zh": "n. 和解, 和好, 复交, 调解, 调停, 和谐, 一致, 甘愿, 顺从；[经"}, {"w": "reef", "day": 30, "zh": "n. 暗礁, 礁, 缩帆；v. 缩(帆)"}, {"w": "scarf", "day": 33, "zh": "n. 围巾, 头巾, 领带, 领巾, 嵌接；vt. 用围巾围, 嵌接"}, {"w": "scone", "day": 40, "zh": "n. 烤饼"}, {"w": "shard", "day": 30, "zh": "n. 陶瓷碎片, 鞘翅, 薄硬壳"}, {"w": "shone", "day": 40, "zh": "shine的过去式和过去分词"}, {"w": "sling", "day": 33, "zh": "n. 投石器, 抛掷, 吊索, 吊钩；vt. 用投石器投掷, 用吊钩吊上, 吊起"}, {"w": "sludge", "day": 39, "zh": "n. 软泥, 泥泞；[化] 沉淀物; 泥状沉淀"}, {"w": "spat", "day": 39, "zh": "n. 蚝卵, 口角, 拍打；vi. 拍打, 争吵；spit的过去式和过去分词"}, {"w": "stairwell", "day": 18, "zh": "n. 楼梯井"}, {"w": "stubborn", "day": 39, "zh": "a. 顽固的, 不听话的, 执拗的, 棘手的"}, {"w": "sunburnt", "day": 40, "zh": "a. 晒黑的, 有晒斑的, 日炙的"}, {"w": "vault", "day": 18, "zh": "n. 拱顶, 窖, 地下室, 撑竿跳, 穹窿；vt. 做成圆拱形, 撑竿跳过；v"}, {"w": "vial", "day": 33, "zh": "n. 小瓶；vt. 装入小瓶"}, {"w": "windowsill", "day": 33, "zh": "n. 窗台"}, {"w": "wreckage", "day": 30, "zh": "n. 残骸, 失事, 破坏；[经] (船双等的)失事遭难"}];
const file = path.join(ROOT, 'index.html');
let s = fs.readFileSync(file, 'utf8');
function findBlock(name) {
  const m = new RegExp('(?:const|let|var)\\s+' + name + '\\s*=\\s*').exec(s);
  let i = m.index + m[0].length, d = 0, q = null, j = i;
  for (; j < s.length; j++) { const c = s[j];
    if (q) { if (c === '\\') { j++; continue } if (c === q) q = null; continue }
    if (c === '"' || c === "'" || c === '`') { q = c; continue }
    if (c === '[' || c === '{') d++;
    if (c === ']' || c === '}') { d--; if (!d) break } }
  return [i, j + 1];
}
const [a, b] = findBlock('PASSAGES');
const P = eval('(' + s.slice(a, b) + ')');
// 每日词汇里的中文释义和例句
const dayInfo = {};
const ddir = path.join(ROOT, 'vocabularyB1-B2', 'data');
for (const x of W) {
  const f = path.join(ddir, 'day' + String(x.day).padStart(2, '0') + '.js');
  if (!fs.existsSync(f)) continue;
  const t = fs.readFileSync(f, 'utf8');
  const V = new Function(t.replace(/window\.DAY_META\s*=/, 'var __m=') + ';return VOCAB_DATA;')();
  const v = V.find(v => v.word.toLowerCase() === x.w.toLowerCase());
  if (v) dayInfo[x.w] = v;
}
const esc = w => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const report = [];
let added = 0;
for (const x of W) {
  const stem = x.w.endsWith('y') ? esc(x.w.slice(0, -1)) + '(?:y|ies|ied)' : esc(x.w) + '(?:s|es|ed|d|ing)?';
  // 区分大小写：避免把 Harbour Crest 这类专名当成 crest；句首大写也算
  const re = new RegExp('\\b(' + stem + ')\\b');
  const reStart = new RegExp('^["“\\s]*(' + stem.charAt(0).toUpperCase() + stem.slice(1) + ')\\b');
  const hits = [];
  P.forEach((p, pi) => (p.paragraphs || []).forEach((para, gi) => para.split('\u2063').forEach((sen, si) => {
    const m = re.exec(sen) || reStart.exec(sen); if (m) hits.push({ pi, gi, si, sen: sen.trim(), form: m[1] });
  })));
  if (!hits.length) { report.push(x.w + ': 没找到'); continue; }
  const seenP = new Set();
  for (const h of hits) {
    if (seenP.has(h.pi) || seenP.size >= 3) continue; seenP.add(h.pi);  // 每个词最多标 3 章：首次出场 + 2 次复习
    const p = P[h.pi]; p.vocab = p.vocab || [];
    if (p.vocab.some(v => v.word.toLowerCase() === h.form.toLowerCase())) continue;
    const di = dayInfo[x.w];
    const zhS = ((p.zhs || [])[h.gi] || [])[h.si] || '';
    const ex = [[h.sen, zhS]];
    if (di && di.example) ex.push([di.example, di.exampleZh || '']);
    p.vocab.push({ word: h.form, meaning: di ? di.zh : x.zh, ex, extra: 'daily' + x.day });
    added++;
  }
  report.push(x.w + ' → ' + [...seenP].map(i => P[i].id).join(', '));
}
const bak = path.join(ROOT, '_to_delete', 'index_before_add51.html');
fs.mkdirSync(path.dirname(bak), { recursive: true });
if (!fs.existsSync(bak)) fs.writeFileSync(bak, s);
s = s.slice(0, a) + JSON.stringify(P, null, 2) + s.slice(b);
fs.writeFileSync(file, s);
console.log(report.join('\n'));
console.log('\n共加了 ' + added + ' 个词条（' + W.length + ' 个词）。原文件备份在 ' + bak);
