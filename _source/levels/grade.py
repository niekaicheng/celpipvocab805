import csv, json, re, collections
from spacy.lang.en.stop_words import STOP_WORDS
D = 'D:/games/celpipvocab805/_source/levels/dl/'
GR = {}
for r in csv.DictReader(open(D + 'NGSL-GR_rank.csv', encoding='utf-8-sig')):
    GR.setdefault(r['Word'].strip().lower(), int(r['WordID']))
NAWL = {r['Word'].strip().lower(): int(r['Rank']) for r in csv.DictReader(open(D + 'NAWL_12_stats.csv', encoding='utf-8-sig'))}
NDEF = {}
for r in csv.DictReader(open(D + 'NAWL_12_with_en_definitions.csv', encoding='utf-8-sig')):
    NDEF.setdefault(r['Meanings'].strip().lower(), (r['English Definition'], r['POS']))
R = json.load(open('lemma_rank.json')); S = json.load(open('story_words.json'))
def lvl(l):
    g = GR.get(l)
    if g is not None and g <= 1000: return '1'
    if g is not None and g <= 2809: return '2'
    if g is not None: return '3'
    if l in NAWL: return 'N'
    r = R.get(l)
    if r and r <= 10000: return '4'
    return '5'
NAME = {'1': 'NGSL 1–1000 (A1–A2)', '2': 'NGSL 1001–2809 (B1)', '3': 'NGSL-GR 2810–5050 (B2)', 'N': 'NAWL academic (B2–C1)',
        '4': 'beyond lists, top 10k (C1)', '5': 'rare / specialised (C2+)'}
# 1) story words outside the target list
oth = S['other']; c = collections.Counter(); t = collections.Counter()
for l, n in oth.items(): c[lvl(l)] += 1; t[lvl(l)] += n
print('OTHER unique', len(oth), {NAME[k]: c[k] for k in '123N45'}); print('OTHER tokens', sum(t.values()), {k: t[k] for k in '123N45'})
# 2) the 1487 target words (phrase -> hardest content word)
tc = collections.Counter(); tl = set(); per = []
for ch, w, lems in S['targets']:
    tl.update(lems)
    cont = [l for l in lems if l not in STOP_WORDS] or lems
    order = '123N45'
    k = max((lvl(l) for l in cont), key=order.index)
    tc[k] += 1; per.append((ch, w, k))
print('TARGET', {NAME[k]: tc[k] for k in '123N45'})
json.dump(per, open('target_levels.json', 'w'))
# 3) list words not met anywhere in the story or the target list
present = set(S['all']) | tl
miss = collections.defaultdict(list)
for w, g in sorted(GR.items(), key=lambda x: x[1]):
    if w not in present and re.fullmatch(r"[a-z][a-z'-]*", w): miss[lvl(w)].append(w)
nawl_miss = [w for w in sorted(NAWL, key=NAWL.get) if w not in present and w not in GR]
print('MISSING', {NAME[k]: len(miss[k]) for k in '123'}, 'NAWL', len(nawl_miss), 'of', len([w for w in NAWL if w not in GR]))
print('total GR', len(GR), 'present', sum(1 for w in GR if w in present))
for k in '123': print(k, miss[k][:40])
print('N', nawl_miss[:40])
json.dump({'miss': miss, 'nawl': nawl_miss, 'GR': GR, 'NAWL': NAWL, 'NDEF': NDEF}, open('missing2.json', 'w'))
