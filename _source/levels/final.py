import json, re, collections
M = json.load(open('missing2.json')); S = json.load(open('story_words.json')); R = json.load(open('lemma_rank.json'))
GR, NAWL, NDEF = M['GR'], M['NAWL'], M['NDEF']
tl = {l for _, _, ls in S['targets'] for l in ls}
present = set(S['all']) | tl
def variants(w):
    v = {w}
    for a, b in [('our', 'or'), ('ise', 'ize'), ('isation', 'ization'), ('yse', 'yze'), ('tre', 'ter'), ('ence', 'ense'), ('ogue', 'og'), ('ll', 'l'), ('ae', 'e'), ('oe', 'e')]:
        if a in w: v.add(w.replace(a, b))
        if b in w: v.add(w.replace(b, a))
    return v
def seen(w): return any(x in present for x in variants(w))
lv = lambda g: '1' if g <= 1000 else '2' if g <= 2809 else '3'
miss = collections.defaultdict(list)
for w, g in sorted(GR.items(), key=lambda x: x[1]):
    if re.fullmatch(r"[a-z][a-z'-]*", w) and not seen(w): miss[lv(g)].append(w)
nawl = [w for w in sorted(NAWL, key=NAWL.get) if w not in GR and not seen(w)]
print({k: len(v) for k, v in miss.items()}, 'nawl', len(nawl))
# story words outside the list that are above B2
def band(l):
    g = GR.get(l)
    if g: return lv(g)
    if l in NAWL: return 'N'
    r = R.get(l); return '4' if r and r <= 10000 else '5'
hard = [l for l in S['other'] if band(l) in '45' and re.fullmatch(r"[a-z]{3,}", l)]
hard.sort(key=lambda l: R.get(l, 99999))
print('story hard', len(hard))
P = {p['id']: p for p in json.load(open('D:/games/celpipvocab805/_source/story/passages_new.json'))}
out = {
 'story': [{'w': l, 'b': band(l), 'ex': S['ex'][l], 'ch': P[S['ch'][l][0]]['title'].split(' · ')[0], 'cid': S['ch'][l][0]} for l in hard],
 'b2': [{'w': w, 'r': GR[w]} for w in miss['3']],
 'b1': [{'w': w, 'r': GR[w]} for w in miss['2']],
 'nawl': [{'w': w, 'd': (NDEF.get(w) or ('', ''))[0], 'pos': (NDEF.get(w) or ('', ''))[1]} for w in nawl],
 'a': [{'w': w, 'r': GR[w]} for w in miss['1']],
}
json.dump(out, open('screen_data.json', 'w'), ensure_ascii=False)
print({k: len(v) for k, v in out.items()})
print(out['b2'][:30])
