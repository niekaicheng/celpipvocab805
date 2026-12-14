import json, re, collections
from spacy.lang.en.stop_words import STOP_WORDS
from lvl import lvl, GR, NAWL, bases
S = json.load(open('story_words.json')); M = json.load(open('missing2.json'))
P = json.load(open('D:/games/celpipvocab805/_source/story/passages_new.json')); PI = {p['id']: p for p in P}
full = ' '.join(' '.join(p['paragraphs']) for p in P)
lower_words = set(re.findall(r"\b[a-z][a-z'-]*\b", full))
O = '123N45'
oth = {l: n for l, n in S['other'].items() if not (lvl(l) in '45' and not any(f in lower_words for f in [l] + bases(l)) and l not in lower_words)}
print('dropped as names', len(S['other']) - len(oth), sorted(set(S['other']) - set(oth))[:30])
c = collections.Counter(); t = collections.Counter()
for l, n in oth.items(): c[lvl(l)] += 1; t[lvl(l)] += n
N = len(oth); T = sum(t.values())
res = {'other_unique': N, 'other_tokens': T, 'other': {k: [c[k], round(100*c[k]/N, 1)] for k in O}, 'other_tok': {k: [t[k], round(100*t[k]/T, 1)] for k in O},
       'tok_total': S['tok_total'], 'tok_target': S['tok_target'], 'fn_lemmas': len(S['fn'])}
tc = collections.Counter()
for ch, w, lems in S['targets']:
    cont = [l for l in lems if l not in STOP_WORDS] or lems
    tc[max((lvl(l) for l in cont), key=O.index)] += 1
res['target'] = {k: [tc[k], round(100*tc[k]/1487, 1)] for k in O}
# screen data
order = [p['id'] for p in P]
def first_ch(l): return min(S['ch'][l], key=order.index)
hard = sorted([l for l in oth if lvl(l) in '45' and re.fullmatch(r'[a-z]{3,}', l)], key=lambda l: (order.index(first_ch(l)), l))
tl = {l for _, _, ls in S['targets'] for l in ls}; present = set(S['all']) | tl
def seen(w): return w in present or any(b in present for b in bases(w)) or any(v in present for v in [w.replace('or', 'our'), w.replace('ize', 'ise'), w.replace('er', 're')])
gl = lambda g: '1' if g <= 1000 else '2' if g <= 2809 else '3'
miss = collections.defaultdict(list)
for w, g in sorted(GR.items(), key=lambda x: x[1]):
    if re.fullmatch(r"[a-z][a-z'-]*", w) and not seen(w): miss[gl(g)].append(w)
nawl = [w for w in sorted(NAWL, key=NAWL.get) if w not in GR and not seen(w)]
NDEF = M['NDEF']
# example sentence: the sentence where the lemma first occurs in story order
ex = {}
import spacy
for l in hard:
    cid = first_ch(l); ex[l] = (cid, S['ex'][l])
out = {
 'story': [{'w': l, 'b': lvl(l), 'ex': ex[l][1], 'ch': PI[ex[l][0]]['title'].split(' · ')[0], 'cid': ex[l][0]} for l in hard],
 'b2': [{'w': w, 'r': GR[w]} for w in miss['3']], 'b1': [{'w': w, 'r': GR[w]} for w in miss['2']],
 'nawl': [{'w': w, 'd': (NDEF.get(w) or ['', ''])[0], 'pos': (NDEF.get(w) or ['', ''])[1]} for w in nawl],
 'a': [{'w': w, 'r': GR[w]} for w in miss['1']]}
res['missing'] = {k: len(v) for k, v in out.items()}; res['gr_present'] = sum(1 for w in GR if seen(w))
json.dump(out, open('screen_data.json', 'w'), ensure_ascii=False); json.dump(res, open('result.json', 'w'))
print(json.dumps(res, indent=1)); print(hard[:40])
