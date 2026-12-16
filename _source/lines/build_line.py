import sys, os, re, json, importlib, collections
LINE = sys.argv[1]                      # tide | clear
HOME = os.path.expanduser('~')
ROOT = f'{HOME}/mnt/celpipvocab805'
SRC = f'{HOME}/work/src'
OUT = sys.argv[2] if len(sys.argv) > 2 else f'{HOME}/work/out'
os.makedirs(OUT, exist_ok=True)
sys.path.insert(0, f'{SRC}/levels'); sys.path.insert(0, f'{SRC}/{LINE}'); sys.path.insert(0, f'{SRC}/{LINE}/ch'); sys.path.insert(0, f'{HOME}/work/build')
from lvl import lvl
import spacy
nlp = spacy.load('en_core_web_sm')
if LINE == 'clear': nlp.tokenizer.add_special_case('wed', [{'ORTH': 'wed'}])
chk = importlib.import_module('chk')            # ALIAS, WORLD, OKW
ALIAS = chk.ALIAS
from meanings import M
from meanings2 import M2
MEAN = {**M, **M2}
B = importlib.import_module(f'bible_{LINE}')
PL = json.load(open(f'{SRC}/{LINE}/plan.json'))
NEW = {int(k): v for k, v in PL['new'].items()}
ALLT = {w for v in NEW.values() for w in v}
WL = json.load(open(f'{SRC}/wordlists/dontknow_latest_544.json'))
GROUP = {w: g for g in ('b2', 'b1', 'ac', 'a', 'story') for w in WL[g]['all']}
IDXV = json.load(open(f'{HOME}/work/idx_vocab.json'))
IDXT = json.load(open(f'{HOME}/work/idx_tags.json'))
NCH = (36 if LINE == 'tide' else 19) if os.environ.get('PART3', '1') == '1' else (29 if LINE == 'tide' else 15)
PFX = 't' if LINE == 'tide' else 'c'
NAME = 'Tide Harbour' if LINE == 'tide' else 'Clear Harbour'
NAME_ZH = '潮港' if LINE == 'tide' else '晴港'
SEP = '⁣'
ZHTAG = re.compile(r'【([^|】]+)\|([^】]+)】')

def zclean(z): return ZHTAG.sub(lambda m: m.group(1), z)

# ---------- read chapters ----------
CH = []
for n in range(NCH):
    mod = importlib.import_module(f'c{n:02d}')
    paras = [[]]
    for s in mod.S:
        if s == '##': paras.append([]); continue
        paras[-1].append(s)
    paras = [p for p in paras if p]
    CH.append({'n': n, 'id': f'{PFX}{n}', 'T': mod.T, 'paras': paras})

# ---------- find target occurrences ----------
def lem(t):
    l = t.lemma_.lower(); return ALIAS.get(l, l)
occ = collections.defaultdict(list)       # word -> [(chap n, global sent idx, form)]
for c in CH:
    c['sents'] = [s for p in c['paras'] for s in p]
    c['hits'] = []                          # per sentence: [(word, form)]
    for si, (en, zh) in enumerate(c['sents']):
        h = []
        for t in nlp(en):
            if not t.is_alpha: continue
            l = lem(t); tx = t.text.lower()
            w = l if l in ALLT else tx if tx in ALLT else None
            if w: h.append((w, t.text)); occ[w].append((c['n'], si, t.text))
        c['hits'].append(h)
missing = sorted(ALLT - set(occ))
if missing: print('WARNING words never found', missing)

# ---------- tags ----------
TOPIC = {}
if LINE == 'tide':
    TOPIC_CH = {1:'D',2:'W',3:'P',4:'S',5:'G',6:'B',7:'G',8:'L',9:'G',10:'P',11:'G',12:'E',13:'D',14:'H',15:'L',16:'S',17:'S',18:'G',19:'P',20:'A',21:'T',22:'L',23:'G',24:'B',25:'B',26:'C',27:'L',29:'B',30:'L',31:'D',32:'H',33:'S',34:'D',35:'G'}
else:
    TOPIC_CH = {1:'D',2:'E',3:'G',4:'P',5:'B',6:'B',7:'G',8:'P',9:'D',10:'E',11:'B',12:'A',13:'G',15:'B',16:'E',17:'A',18:'G'}
for n, ws in NEW.items():
    for w in ws: TOPIC.setdefault(w, TOPIC_CH.get(n, 'M'))
POS = {'n': 'n', 'v': 'v', 'adj': 'a', 'adv': 'd', 'conj': 'o', 'prep': 'o', 'pron': 'o', 'int': 'o'}
RUDE = {'bastard', 'crap', 'damn'}
def tag(w):
    if w in IDXT: return IDXT[w]
    m = re.match(r'([a-z]+)\.', MEAN.get(w, 'n.'))
    p = POS.get(m.group(1) if m else 'n', 'o')
    g = GROUP.get(w, '')
    lv = {'b1': '1', 'a': '1', 'b2': '2', 'ac': '3', 'story': '3'}.get(g) or {'1': '1', '2': '1', '3': '2'}.get(lvl(w), '3')
    use = 's' if w in RUDE else 'r' if g == 'ac' or lv == '3' else 'b'
    return p + TOPIC.get(w, 'M') + use + lv

# ---------- passages ----------
def ex_for(w, here):
    if w in IDXV and IDXV[w].get('ex'): return IDXV[w]['ex']
    out = []
    seen = set()
    for (n, si, f) in occ.get(w, []):
        if n == here or (n, si) in seen: continue
        seen.add((n, si)); en, zh = CH[n]['sents'][si]
        out.append([en, zclean(zh)])
        if len(out) == 2: break
    if len(out) < 2:   # fall back to other sentences of this chapter
        for (n, si, f) in occ.get(w, []):
            if n != here or len(out) == 2: continue
            en, zh = CH[n]['sents'][si]
            if [en, zclean(zh)] not in out: out.append([en, zclean(zh)])
    return out[:2]

def meaning_frags(w):
    m = re.sub(r'^[a-z./]+\s*', '', MEAN.get(w, ''))
    m = re.sub(r'（[^）]*）|\([^)]*\)', '', m)
    fr = [x.strip() for x in re.split(r'[，；,;/]', m) if len(x.strip()) >= 2]
    return fr

PASS, ZHV = [], {}
PART = {}
for i, (tz, te, ids, *_rest) in enumerate(B.PARTS):
    for cid in ids: PART[cid] = i
ACTZ = ['起', '承', '转', '合']; ACTE = ['Act I', 'Act II', 'Act III', 'Act IV']
for c in CH:
    n, cid = c['n'], c['id']
    new = NEW.get(n, []) if n else []
    order = []
    for h in c['hits']:
        for w, f in h:
            if w not in order: order.append(w)
    words = [w for w in order if w in new] + [w for w in order if w not in new]
    forms = collections.defaultdict(set)
    for h in c['hits']:
        for w, f in h: forms[w].add(f.lower())
    vocab = []
    for w in words:
        v = {'word': w, 'meaning': MEAN.get(w, IDXV.get(w, {}).get('meaning', '')), 'ex': ex_for(w, n)}
        fs = sorted(forms[w] | {w}, key=len, reverse=True)
        v['forms'] = fs
        vi = IDXV.get(w, {}).get('vimg') or f"image2/vocab/x_{w.replace(' ', '_')}.jpg"
        if vi: v['vimg'] = vi
        if w not in new: v['src'] = 'rev'
        vocab.append(v)
    # zh vocab per sentence
    zv = []
    for si, (en, zh) in enumerate(c['sents']):
        lst = []
        tags = ZHTAG.findall(zh); zc = zclean(zh)
        hw = [w for w, f in c['hits'][si]]
        if tags:
            for ph, w in tags: lst.append([ph, w, 0 if w in new else 1])
        else:
            for w in dict.fromkeys(hw):
                best = None
                for fr in meaning_frags(w):
                    if fr in zc: best = fr; break
                if not best:
                    for fr in meaning_frags(w):
                        for L in (3, 2):
                            for k in range(len(fr) - L + 1):
                                sub = fr[k:k + L]
                                if sub in zc and not re.search(r'[的了是一]', sub): best = sub; break
                            if best: break
                        if best: break
                if best: lst.append([best, w, 0 if w in new else 1])
        zv.append(lst)
    ZHV[cid] = zv
    T = c['T']
    num = '✦' if n == 0 else str(n)
    short_en = T[0].split(' · ', 1)[-1]; short_zh = T[1].split(' · ', 1)[-1]
    nwords = sum(len(re.findall(r"[A-Za-z']+", s[0])) for s in c['sents'])
    pi = PART.get(cid, 0)
    month = T[2]
    PASS.append({
        'id': cid,
        'tab': ('✦ Prologue' if n == 0 else f'{n}. {short_en}'),
        'tab_zh': ('✦ 序章' if n == 0 else f'{n}. {short_zh}'),
        'title': T[0], 'title_zh': T[1],
        'subtitle': f"{ACTE[pi]} ｜ {B.PARTS[pi][1]}{(' ｜ ' + month) if month else ''} ｜ {len(vocab)} words",
        'subtitle_zh': f"{ACTZ[pi]} ｜ {B.PARTS[pi][0]}{(' ｜ ' + month) if month else ''} ｜ {len(vocab)} 词",
        'img': '', 'shots': [], 'shotImg': [],
        'paragraphs': [(' ' + SEP).join(s[0] for s in p) for p in c['paras']],
        'translations': [''.join(zclean(s[1]) for s in p) for p in c['paras']],
        'zhs': [[zclean(s[1]) for s in p] for p in c['paras']],
        'vocab': vocab,
    })

SHOTJ = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'line_shots2.json')))
for p in PASS:
    ks = SHOTJ.get(p['id'])
    if ks: p['img'] = p['id']; p['shots'] = ks; p['shotImg'] = ks
TAGS = {}
for p in PASS:
    for v in p['vocab']: TAGS[v['word'].lower()] = tag(v['word'])

# ---------- bible ----------
IB = None
L = open(f'{ROOT}/index.html', encoding='utf-8').read().split('\n')
def find_line(prefix):
    for i, l in enumerate(L):
        if l.lstrip().startswith(prefix): return i
    raise KeyError(prefix)
def jsval(i, name):
    return json.loads(L[i].strip()[len(f'const {name} = '):].rstrip().rstrip(';'))
import subprocess
ibj = subprocess.run(['node', '-e', "const L=require('fs').readFileSync(process.argv[1],'utf8').split('\\n');const l=L.find(x=>x.trimStart().startsWith('const BIBLE = '));process.stdout.write(JSON.stringify(eval('('+l.trim().slice(14).replace(/;$/,'')+')')))", f'{ROOT}/index.html'], capture_output=True, text=True).stdout
IB = json.loads(ibj)
ichars = {c['name']: (c, IB['en']['chars'][i]) for i, c in enumerate(IB['chars'])}
chars_zh, chars_en = [], []
for name, val in B.CHARS.items():
    if len(val) == 3:                        # a character of the main story: who/trait come from index.html
        az, ae, chs = val
        zc, ec = ichars[name]
        chars_zh.append({'name': zc['name'], 'en': zc['en'], 'img': zc.get('img', ''), 'slug': zc.get('slug', ''), 'who': zc['who'], 'trait': zc['trait'], 'arc': az, 'chs': chs})
        chars_en.append({'name': ec['name'], 'en': ec['en'], 'img': zc.get('img', ''), 'slug': zc.get('slug', ''), 'who': ec['who'], 'trait': ec['trait'], 'arc': ae, 'chs': chs})
    else:
        wz, tz, az, we, te, ae, chs, slug = val
        zc, ec = ichars.get(name, ({'name': name, 'en': name}, {'name': name, 'en': name}))
        img = zc.get('img', '') if slug else ''
        chars_zh.append({'name': zc['name'], 'en': zc['en'], 'img': img, 'slug': slug, 'who': wz, 'trait': tz, 'arc': az, 'chs': chs})
        chars_en.append({'name': ec['name'], 'en': ec['en'], 'img': img, 'slug': slug, 'who': we, 'trait': te, 'arc': ae, 'chs': chs})
def parts(lang):
    out = []
    for tz, te, ids, xz, xe in B.PARTS:
        out.append({'title': tz if lang == 'zh' else te, 'text': xz if lang == 'zh' else xe,
                    'chs': [[i, B.TITLES[i][2] if lang == 'zh' else B.TITLES[i][3]] for i in ids]})
    return out
if LINE == 'tide':
    wimg = [f"image2/story_{x}.jpg" for x in ['t1_s1', 't21_s9', 't13_s1', 't15_s20', 't12_s1', 't4_s6', 't3_s10', 't14_s13', 't15_s26', 't20_s10']]
    hero = "image2/story_t1_s1.jpg"; dimg = ["image2/story_t0_s4.jpg"]
else:
    wimg = [f"image2/story_{x}.jpg" for x in ['c1_s1', 'c2_s1', 'c3_s9', 'c3_s23', 'c11_s25', 'c10_s16', 'c4_s8', 'c12_s13', 'c13_s10']]
    hero = "image2/story_c1_s1.jpg"; dimg = ["image2/story_c0_s5.jpg"]
assert len(wimg) == len(B.WORLD), 'one world image per WORLD entry'
BIBLE = {
    'world': [[a, b] for a, b, c, d in B.WORLD], 'chars': chars_zh, 'parts': parts('zh'), 'theme': B.THEME[0],
    'dreams': [[a, b] for a, b, c, d in B.DREAMS], 'clues': [[c[3], c[4], c[5]] for c in B.CLUES],
    'en': {'world': [[c, d] for a, b, c, d in B.WORLD], 'chars': chars_en, 'parts': parts('en'), 'theme': B.THEME[1],
           'dreams': [[c, d] for a, b, c, d in B.DREAMS], 'clues': [[c[6], c[7], c[8]] for c in B.CLUES]},
    'titles_en': {p['id']: p['title'] for p in PASS},
    'images': {'hero': hero, 'world': wimg[:len(B.WORLD)], 'dreams': dimg},
}
CLUE_SRC = [[c[0], c[1], c[2]] for c in B.CLUES]
for cid, phrase, _ in CLUE_SRC:
    p = next(x for x in PASS if x['id'] == cid)
    if not any(phrase in s for s in p['paragraphs']): print('WARNING clue phrase not found', cid, phrase)

# ---------- places: see map_lines.py (applied after the page is assembled) ----------

# ---------- assemble page ----------
s = '\n'.join(L)
def replace_const(s, name, value_js):
    i = s.index(f'const {name} = ')
    if name == 'PASSAGES':
        j = s.index('\n    const STORAGE_KEY', i)
        return s[:i] + f'const {name} = {value_js};\n' + s[j:]
    j = s.index('\n', i)
    return s[:i] + f'const {name} = {value_js};' + s[j:]
J = lambda o: json.dumps(o, ensure_ascii=False)
s = replace_const(s, 'PASSAGES', J(PASS))
s = replace_const(s, 'ZH_VOCAB', J(ZHV))
s = replace_const(s, 'VOCAB_TAGS', J(TAGS))
s = replace_const(s, 'BIBLE', J(BIBLE))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import map_lines
s = map_lines.apply(s, LINE)
cs_i = s.index('const CLUE_SRC = ['); cs_j = s.index('];', cs_i) + 2
s = s[:cs_i] + f'const CLUE_SRC = {J(CLUE_SRC)};' + s[cs_j:]

def rep(a, b, count=1, must=True):
    global s
    if must and a not in s: raise SystemExit('pattern not found: ' + a[:80])
    s = s.replace(a, b, count)
# storage keys: this page keeps its own marks
s = s.replace("'v3_celpip_reading_mastered_v1'", f"'{LINE}_reading_mastered_v1'").replace("'v3_celpip_reading_unknown_v1'", f"'{LINE}_reading_unknown_v1'")
s = s.replace("'v3_maple_", f"'{LINE}_maple_")
# journey lock off by default on this page
rep(f"localStorage.getItem('{LINE}_maple_jr_lock') !== '0'", f"localStorage.getItem('{LINE}_maple_jr_lock') === '1'")
# titles
rep('<title>Maple Harbour · The City of Tidelight</title>', f'<title>Maple Harbour · {NAME}</title>')
rep('uppercase text-stone-500 mt-1">City of Tidelight</span>', f'uppercase text-stone-500 mt-1">{NAME}</span>')
rep("title: '枫港 · 潮光之城', sub: 'Maple Harbour · The City of Tidelight'", f"title: '枫港 · {NAME_ZH}', sub: 'Maple Harbour · {NAME}'")
rep("title: 'Maple Harbour', sub: 'The City of Tidelight · 潮光之城'", f"title: 'Maple Harbour', sub: '{NAME} · {NAME_ZH}'")
# relationship graph is drawn for the main story's cast only
rep("html += relGraphHTML(B.chars, F);", "/* relationship graph: main story only */")
# word index page of this line
rep("window.open('vocab_index.html', 'v3vocab')", f"window.open('{LINE}_vocab.html', '{LINE}vocab')")
# sentences are given exactly (separator ⁣ between sentences)
rep("function splitIntoSentences(text) {", "function splitIntoSentences(text) {\n      if (text.indexOf('\\u2063') >= 0) return text.split('\\u2063');")
# a word may appear in several forms (v.forms)
rep("""const escaped = v.word.replace(/[.*+?^${}()|[\\]\\\\]/g, '\\\\$&');""",
    """const escaped = (v.forms || [v.word]).map(f => f.replace(/[.*+?^${}()|[\\]\\\\]/g, '\\\\$&')).join('|');""")
rep("""re: new RegExp('\\\\b(' + String(v.word).replace(/[.*+?^${}()|[\\]\\\\]/g, '\\\\$&') + ')\\\\b', 'gi'), extra: !!v.src""",
    """re: new RegExp('\\\\b(' + (v.forms || [v.word]).map(f => String(f).replace(/[.*+?^${}()|[\\]\\\\]/g, '\\\\$&')).join('|') + ')\\\\b', 'gi'), extra: !!v.src""")
rep("${v.src === '159' ? 'CLB7 · 159' : 'PDF · 540'}", "${v.src === 'rev' ? 'Review' : v.src === '159' ? 'CLB7 · 159' : 'PDF · 540'}")
# examples: highlight any form of the word
rep("function highlightWord(sentence, word) {", "function highlightWord(sentence, word) {\n      const fv = FORMS_OF[String(word).toLowerCase()]; if (fv) { const rx = new RegExp('\\\\b(' + fv.map(f => f.replace(/[.*+?^${}()|[\\]\\\\]/g, '\\\\$&')).join('|') + ')\\\\b', 'gi'); return escHTML(sentence).replace(rx, '<b class=\"text-amber-700\">$1</b>'); }")
# forms map + migrate the old marks of this line's first page (word -> k/u)
mig = f"""
    const FORMS_OF = {{}};
    PASSAGES.forEach(p => (p.vocab || []).forEach(v => {{ const k = v.word.toLowerCase(); FORMS_OF[k] = [...new Set([...(FORMS_OF[k] || []), ...(v.forms || [v.word])])]; }}));
    (function migrateOldMarks() {{
      try {{
        if (localStorage.getItem('{LINE}_marks_migrated_v1')) return;
        const old = JSON.parse(localStorage.getItem('{LINE}_marks_v1') || '{{}}');
        PASSAGES.forEach(p => (p.vocab || []).forEach(v => {{
          const k = `${{p.id}}:${{v.word}}`;
          if (old[v.word] === 'k') masteredSet.add(k); else if (old[v.word] === 'u') unknownSet.add(k);
        }}));
        localStorage.setItem(STORAGE_KEY, JSON.stringify([...masteredSet]));
        localStorage.setItem(UNKNOWN_KEY, JSON.stringify([...unknownSet]));
        localStorage.setItem('{LINE}_marks_migrated_v1', '1');
      }} catch (e) {{ }}
    }})();
"""
rep("    window.addEventListener('storage', e => {\n      if (e.key !== STORAGE_KEY", mig + "    window.addEventListener('storage', e => {\n      if (e.key !== STORAGE_KEY")
open(f'{OUT}/{LINE}.html', 'w', encoding='utf-8').write(s)

# ---------- word index page ----------
tpl = open(f'{ROOT}/_source/story/vidx_template.html', encoding='utf-8').read()
words = []
for ci, p in enumerate(PASS):
    c = CH[ci]
    for v in p['vocab']:
        if v.get('src') == 'rev': continue           # one entry per word: its first chapter
        o = []
        for (n, si, f) in occ[v['word']]:
            en, zh = CH[n]['sents'][si]
            zsp = next((ph for ph, w, x in ZHV[CH[n]['id']][si] if w == v['word']), '')
            o.append([si, en, zclean(zh), f, zsp, n])
        words.append({'w': v['word'], 'm': v['meaning'], 't': TAGS.get(v['word'], ''), 'src': GROUP.get(v['word'], 'b1' if LINE == 'clear' else 'b2'),
                      'c': ci, 'img': v.get('vimg', ''), 'o': [x for x in o if x[5] == ci] + [x for x in o if x[5] != ci]})
# occurrences from other chapters link to their own chapter: store chapter in a parallel list
for wd in words:
    oc = [x for x in occ[wd['w']]]
DATA = {'words': words, 'chapters': [{'id': p['id'], 't': p['title'], 'tz': p['title_zh']} for p in PASS]}
vt = tpl.replace('__DATA__', J(DATA))
vt = vt.replace("'v3_celpip_reading_mastered_v1'", f"'{LINE}_reading_mastered_v1'").replace("'v3_celpip_reading_unknown_v1'", f"'{LINE}_reading_unknown_v1'")
vt = vt.replace("'v3_vidx_", f"'{LINE}_vidx_")
vt = vt.replace('href="index.html" target="v3story"', f'href="{LINE}.html" target="{LINE}story"')
vt = vt.replace("return `index.html#${encodeURIComponent(CH[w.c].id)}", "return `" + LINE + ".html#${encodeURIComponent(CH[o.length > 5 ? o[5] : w.c].id)}")
assert LINE + ".html#${encodeURIComponent(CH[o.length" in vt
vt = re.sub(r"src: \{ '805': 'CELPIP 805', '159': 'CLB7·159', '540': 'PDF·540' \}", "src: { 'b2': 'B2 gap', 'b1': 'B1 gap', 'ac': 'Academic', 'a': 'A1–A2' }", vt)
vt = vt.replace('<small>Maple Harbour · City of Tidelight</small>', f'<small>Maple Harbour · {NAME}</small>')
vt = vt.replace('<div class="ch">Sentence ${x[0] + 1}</div>', '<div class="ch">${x.length > 5 && x[5] !== w.c ? esc(CH[x[5]].t.split(\' · \')[0]) + \' · \' : \'\'}Sentence ${x[0] + 1}</div>')
vt = vt.replace("more in this chapter ▾", "more in the story ▾")
vt = vt.replace('<div class="pic">${w.img ?', '<div class="pic${w.img ? \'\' : \' nopic\'}">${w.img ?')
vt = vt.replace('.card .pic img {', '.card .pic.nopic { aspect-ratio:auto; height:30px; background:transparent; }\n  .card .pic img {')
open(f'{OUT}/{LINE}_vocab.html', 'w', encoding='utf-8').write(vt)
print('built', LINE, len(PASS), 'chapters,', sum(len(p['vocab']) for p in PASS), 'cards,', len(words), 'index words')
