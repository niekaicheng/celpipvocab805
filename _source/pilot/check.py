import sys, json, re, spacy, collections
sys.path.insert(0, 'D:/games/celpipvocab805/_source/levels')
from lvl import lvl
from texts import *
nlp = spacy.load('en_core_web_sm')
P = json.load(open('D:/games/celpipvocab805/_source/story/passages_new.json'))
book = {}
for p in P:
    for v in p['vocab']:
        ls = [t.lemma_.lower() for t in nlp(v['word'])]
        if len(ls) == 1: book[ls[0]] = v['word']
WORLD = {'fog', 'tide', 'dice', 'attic'}   # the world's own fixed words, glossed on first use
OKW = {'tired'}   # basic words the level tool misses (inflected forms)
O = '123N45'; NAME = {'1': 'A1–A2', '2': 'B1', '3': 'B2', 'N': 'Acad', '4': 'C1', '5': 'C2+'}
def check(name, epi, sents, targets, maxlvl):
    text = ' '.join([epi[0]] + [s for s, _ in sents])
    doc = nlp(text); tl = set(targets)
    world = set(); bad = collections.OrderedDict(); hit = set(); bk = set(); c = collections.Counter(); words = 0
    for t in doc:
        if not t.is_alpha: continue
        words += 1
        l0 = t.lemma_.lower()
        if l0 in tl or t.text.lower() in tl: hit.add(l0 if l0 in tl else t.text.lower()); continue
        if t.pos_ == 'PROPN' or t.ent_type_ in ('PERSON', 'GPE', 'ORG', 'FAC', 'LOC'): continue
        if t.pos_ not in ('NOUN', 'VERB', 'ADJ', 'ADV'): continue
        l = l0; lv = '1' if l in WORLD or l in OKW else lvl(l); c[lv] += 1
        if l in WORLD: world.add(l); continue
        if l in book and O.index(lv) <= O.index(maxlvl): bk.add(l); continue
        if O.index(lv) > O.index(maxlvl): bad[l] = NAME[lv]
    miss = tl - hit
    print(f'== {name}: {words} words, targets used {len(hit)}/{len(tl)}', 'missing', sorted(miss))
    print('   world words', sorted(world)); print('   book words', sorted(bk)); print('   ABOVE LEVEL', dict(bad)); print('   levels', {NAME[k]: c[k] for k in O})
    return {'bad': dict(bad), 'hit': sorted(hit), 'book': sorted(bk), 'world': sorted(world), 'levels': {NAME[k]: c[k] for k in O}, 'words': words}
r1 = check('CLEAR (≤B1)', CLEAR_EPI, CLEAR, CLEAR_T, '2')
r2 = check('TIDE (≤B2)', TIDE_EPI, TIDE, TIDE_T, '3')
json.dump({'clear': r1, 'tide': r2}, open('check.json', 'w'), ensure_ascii=False)
