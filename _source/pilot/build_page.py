import sys, json, re, spacy
sys.path.insert(0, 'D:/games/celpipvocab805/_source/levels'); sys.path.insert(0, 'D:/games/celpipvocab805/_source/story')
from lvl import lvl
from split import split
from texts import *
nlp = spacy.load('en_core_web_sm')
P = {p['id']: p for p in json.load(open('D:/games/celpipvocab805/_source/story/passages_new.json'))}
p25 = P['p25']
TL_EN = [x.strip() for para in p25['paragraphs'] for x in split(para)]
TL_ZH = [z for zs in p25['zhs'] for z in zs]
MEAN = {v['word'].lower(): v.get('meaning', '') for p in P.values() for v in p['vocab']}
WORLD = {'fog', 'tide', 'dice', 'attic'}
CH = json.load(open('check.json'))
def spans(sent, targets, phrases=()):
    """split a sentence into [text, class] runs: t = word to learn, w = world word, l1..l5 = level"""
    marks = []
    for ph in phrases:
        for m in re.finditer(r'\b' + re.escape(ph) + r'\b', sent, re.I): marks.append((m.start(), m.end()))
    out = []
    for t in nlp(sent):
        txt = t.text_with_ws
        if not t.is_alpha: out.append([txt, '']); continue
        l = t.lemma_.lower()
        if any(a <= t.idx < b for a, b in marks) or l in targets or t.text.lower() in targets: cls = 't'
        elif l in WORLD: cls = 'w'
        elif t.pos_ == 'PROPN' or t.ent_type_ in ('PERSON', 'GPE', 'ORG', 'FAC', 'LOC'): cls = 'n'
        elif t.pos_ in ('NOUN', 'VERB', 'ADJ', 'ADV'): cls = 'l' + {'1': '1', '2': '2', '3': '3', 'N': '4', '4': '4', '5': '5'}[lvl(l)]
        else: cls = 'l1'
        out.append([txt, cls])
    return out
def world(key, name, zhname, level, epi, sents, targets, phrases=(), note=''):
    tset = {w.lower() for w in targets}
    rows = [{'en': spans(e, tset, phrases), 'zh': z} for e, z in sents]
    return {'key': key, 'name': name, 'zh': zhname, 'level': level, 'note': note,
            'epi': {'en': epi[0], 'zh': epi[1]} if epi else None, 'rows': rows, 'targets': sorted(targets)}
book_words = [v['word'] for v in p25['vocab']]
W = [
 world('clear', 'Clear Harbour', '晴港线', 'A1–B1', CLEAR_EPI, CLEAR, CLEAR_T,
       note='The boy turned back. No tidelight, no towers: a quiet town. Only words up to B1; the words to learn are B1 words from your gap list (placeholders until you finish screening).'),
 world('tide', 'Tide Harbour', '潮港线', 'A1–B2 · CLB 7', TIDE_EPI, TIDE, TIDE_T + ['parcel', 'massive', 'belongings', 'landlord', 'rigid', 'specified', 'minimal', 'tenants'],
       note='The boy stopped halfway. A city half-way through a change: building sites, rising rents, municipal notices. Words up to B2; B2 gap words plus your word-book words that are B2 or easier.'),
 world('light', 'Tidelight', '潮光线', 'all levels', ("In the dream, the boy jumped into the river.", "梦里，那个男孩跳进了河里。"),
       list(zip(TL_EN, TL_ZH)), [w for w in book_words if ' ' not in w], [w for w in book_words if ' ' in w],
       note='The boy jumped. The story you already have: tidelight, Hale, the creatures. All 1487 word-book words; this chapter is the current Chapter 1, unchanged.'),
]
stats = {'clear': CH['clear'], 'tide': CH['tide']}
tpl = open('pilot_tpl.html', encoding='utf-8').read()
html = tpl.replace('__W__', json.dumps(W, ensure_ascii=False)).replace('__S__', json.dumps(stats, ensure_ascii=False)).replace('__M__', json.dumps(MEAN, ensure_ascii=False))
open('D:/games/celpipvocab805/timelines_pilot.html', 'w', encoding='utf-8').write(html)
print('ok', [len(w['rows']) for w in W])
