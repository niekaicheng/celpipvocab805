import json, collections, re
from spacy.lang.en.stop_words import STOP_WORDS
from lvl import lvl, GR, NAWL
S = json.load(open('story_words.json'))
O = '123N45'
oth = S['other']; c = collections.Counter(); t = collections.Counter()
for l, n in oth.items(): c[lvl(l)] += 1; t[lvl(l)] += n
N = len(oth); T = sum(t.values())
print('OTHER', N, {k: (c[k], round(100*c[k]/N,1)) for k in O}); print('TOK', T, {k: (t[k], round(100*t[k]/T,1)) for k in O})
tc = collections.Counter()
for ch, w, lems in S['targets']:
    cont = [l for l in lems if l not in STOP_WORDS] or lems
    tc[max((lvl(l) for l in cont), key=O.index)] += 1
print('TARGET', {k: (tc[k], round(100*tc[k]/1487,1)) for k in O})
hard = sorted([l for l in oth if lvl(l) in '45' and re.fullmatch(r'[a-z]{3,}', l)])
print('hard', len(hard), hard[:50])
json.dump(hard, open('hard.json','w'))
