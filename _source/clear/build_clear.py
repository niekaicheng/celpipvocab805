import sys, json, importlib, spacy
sys.path.insert(0, 'D:/games/celpipvocab805/_source/levels'); sys.path.insert(0, 'D:/games/celpipvocab805/_source/clear/ch')
from lvl import lvl
from meanings import M
nlp = spacy.load('en_core_web_sm'); nlp.tokenizer.add_special_case('wed', [{'ORTH': 'wed'}])
PL = json.load(open('plan.json')); CK = json.load(open('chk.json'))
ALLT = {w for v in PL['new'].values() for w in v}
WORLD = {'fog', 'tide', 'dice', 'attic', 'marsh', 'bay', 'glow', 'sailor', 'notebook', 'mud'}
LV = {'1': 'l1', '2': 'l2', '3': 'l3', 'N': 'l4', '4': 'l4', '5': 'l5'}
def spans(sent, new):
    out = []
    for t in nlp(sent):
        txt = t.text_with_ws
        if not t.is_alpha: out.append([txt]); continue
        l = t.lemma_.lower(); tx = t.text.lower()
        w = l if l in ALLT else tx if tx in ALLT else None
        if w: out.append([txt, 'tn' if w in new else 'tr', w]); continue
        if l in WORLD: out.append([txt, 'w', l]); continue
        if t.pos_ == 'PROPN' or t.ent_type_ in ('PERSON', 'GPE', 'ORG', 'FAC', 'LOC'): out.append([txt]); continue
        if t.pos_ in ('NOUN', 'VERB', 'ADJ', 'ADV'):
            c = LV[lvl(l)]
            out.append([txt, c] if c != 'l1' else [txt])
        else: out.append([txt])
    # merge plain runs
    m = []
    for s in out:
        if len(s) == 1 and m and len(m[-1]) == 1: m[-1][0] += s[0]
        else: m.append(s)
    return m
CH = []
for n in range(11):
    mod = importlib.import_module(f'c{n:02d}')
    new = PL['new'].get(str(n), []) if n else []; rev = PL['rev'].get(str(n), []) if n else []
    used = set(CK[str(n)]['hits'])
    extra = sorted(used - set(new) - set(rev))
    paras = [[]]
    for s in mod.S:
        if s == '##': paras.append([]); continue
        paras[-1].append({'en': spans(s[0], set(new)), 'zh': s[1], 'say': s[0]})
    CH.append({'n': n, 'title': mod.T[0], 'zh': mod.T[1], 'month': mod.T[2], 'paras': paras,
               'new': new, 'rev': rev + extra, 'words': CK[str(n)]['words']})
D = {'ch': CH, 'm': M, 'all': sorted(ALLT)}
tpl = open('clear_tpl.html', encoding='utf-8').read()
open('D:/games/celpipvocab805/clear.html', 'w', encoding='utf-8').write(tpl.replace('__DATA__', json.dumps(D, ensure_ascii=False)))
print('ok', sum(c['words'] for c in CH))
