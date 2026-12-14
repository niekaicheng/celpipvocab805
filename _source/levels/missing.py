import json, collections, re, spacy
from cefrpy import CEFRAnalyzer
CA = CEFRAnalyzer()
R = json.load(open('lemma_rank.json')); S = json.load(open('story_words.json'))
from spacy.lang.en.stop_words import STOP_WORDS
band = lambda r: 'A' if r and r <= 2000 else 'B' if r and r <= 5000 else 'C' if r and r <= 10000 else 'D'
# 1) the 1487 list on the same scale (phrases: rarest word in them)
tb = collections.Counter(); tphr = 0
tlem = set()
for c, w, lems in S['targets']:
    cont = [l for l in lems if l not in STOP_WORDS and re.fullmatch(r"[a-z'-]+", l)] or lems
    tlem.update(lems)
    r = max((R.get(l, 99999) for l in cont), default=99999)
    if len(lems) > 1: tphr += 1
    tb[band(r if r < 99999 else None)] += 1
print('targets by band', dict(sorted(tb.items())), 'phrases', tphr)
# 2) needed-for-CLB7 words not in the story at all
present = set(S['all']) | tlem
CONTENT_TAGS = {'NN', 'NNS', 'VB', 'VBD', 'VBG', 'VBN', 'VBP', 'VBZ', 'JJ', 'JJR', 'JJS', 'RB', 'RBR', 'RBS'}
def ok(w):
    if w in STOP_WORDS or len(w) < 3 or "'" in w: return False
    if not CA.is_word_in_database(w): return False
    tags = set(CA.get_all_pos_for_word_as_str(w))
    return bool(tags & CONTENT_TAGS)
miss = {b: [] for b in 'ABC'}
for w, r in sorted(R.items(), key=lambda x: x[1]):
    if r > 8000: break
    if w in present or not ok(w): continue
    miss[band(r)].append((w, r))
for b in 'ABC': print(b, len(miss[b]), [w for w, _ in miss[b][:60]])
json.dump({b: miss[b] for b in miss}, open('missing.json', 'w'))
