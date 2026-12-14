import json, re, collections, spacy
from cefrpy import CEFRAnalyzer
CA = CEFRAnalyzer()
nlp = spacy.load('en_core_web_sm')
R = json.load(open('lemma_rank.json'))
P = json.load(open('D:/games/celpipvocab805/_source/story/passages_new.json'))
def band(r):
    if r is None: return 'D'
    return 'A' if r <= 2000 else 'B' if r <= 5000 else 'C' if r <= 10000 else 'D'
# target words
targets = [(p['id'], v['word']) for p in P for v in p['vocab']]
tdoc = {w: [t.lemma_.lower() for t in nlp(w)] for _, w in targets}
single_target_lemmas = {l[0] for w, l in tdoc.items() if len(l) == 1}
CONTENT = {'NOUN', 'VERB', 'ADJ', 'ADV'}
ENTS = {'PERSON', 'GPE', 'ORG', 'LOC', 'NORP', 'FAC', 'WORK_OF_ART', 'EVENT', 'PRODUCT', 'LAW', 'LANGUAGE'}
other = collections.Counter(); other_pos = {}; other_ex = {}; other_ch = collections.defaultdict(set)
alltext_lemmas = set(); fn = collections.Counter(); tok_total = 0; tok_target = 0
for p in P:
    text = ' '.join(p['paragraphs'])
    spans = []
    for v in p['vocab']:
        for m in re.finditer(r'\b' + re.escape(v['word']) + r'\b', text, re.I): spans.append((m.start(), m.end()))
    doc = nlp(text)
    for t in doc:
        if not t.is_alpha: continue
        tok_total += 1
        lem = t.lemma_.lower(); alltext_lemmas.add(lem)
        if any(a <= t.idx < b for a, b in spans) or lem in single_target_lemmas:
            tok_target += 1; continue
        if t.pos_ == 'PROPN' or t.ent_type_ in ENTS or (t.text[0].isupper() and t.i > 0 and not doc[t.i-1].is_sent_start and t.pos_ not in CONTENT): continue
        if t.pos_ not in CONTENT:
            fn[lem] += 1; continue
        other[lem] += 1; other_pos.setdefault(lem, t.pos_); other_ch[lem].add(p['id'])
        if lem not in other_ex: other_ex[lem] = t.sent.text.strip()
json.dump({'other': other, 'pos': other_pos, 'ex': other_ex, 'ch': {k: sorted(v) for k, v in other_ch.items()},
           'all': sorted(alltext_lemmas), 'single_targets': sorted(single_target_lemmas),
           'targets': [[c, w, tdoc[w]] for c, w in targets], 'fn': fn, 'tok_total': tok_total, 'tok_target': tok_target},
          open('story_words.json', 'w'), ensure_ascii=False)
bc = collections.Counter(band(R.get(l)) for l in other); bt = collections.Counter()
for l, n in other.items(): bt[band(R.get(l))] += n
print('content lemmas outside the list', len(other), dict(sorted(bc.items())), 'tokens', dict(sorted(bt.items())))
print('function-word lemmas', len(fn), 'tokens total', tok_total, 'target tokens', tok_target)
for b in 'CD':
    xs = sorted([l for l in other if band(R.get(l)) == b], key=lambda l: R.get(l, 99999))
    print(b, len(xs), xs[:80])
