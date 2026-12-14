import csv, json, re
from wordfreq import zipf_frequency
D = 'D:/games/celpipvocab805/_source/levels/dl/'
GR = {}
for r in csv.DictReader(open(D + 'NGSL-GR_rank.csv', encoding='utf-8-sig')): GR.setdefault(r['Word'].strip().lower(), int(r['WordID']))
NAWL = {r['Word'].strip().lower(): int(r['Rank']) for r in csv.DictReader(open(D + 'NAWL_12_stats.csv', encoding='utf-8-sig'))}
gl = lambda g: '1' if g <= 1000 else '2' if g <= 2809 else '3'
def bases(l):
    out = []
    for suf, rep in [('ily', 'y'), ('ly', ''), ('ier', 'y'), ('iest', 'y'), ('er', ''), ('er', 'e'), ('est', ''), ('est', 'e'), ('r', ''), ('st', ''), ('ness', ''), ('s', ''), ('ing', ''), ('ing', 'e'), ('ise', 'ize'), ('our', 'or'), ('tre', 'ter')]:
        if l.endswith(suf) and len(l) - len(suf) >= 3: out.append(l[:-len(suf)] + rep)
        if suf in ('our', 'tre') and suf in l: out.append(l.replace(suf, rep))
    if re.search(r'(.)\1er$', l): out.append(l[:-3])
    return out
def lvl(l):
    if l == 'datum': l = 'data'
    if l in GR: return gl(GR[l])
    for b in bases(l):
        if b in GR: return gl(GR[b])
    if l in NAWL: return 'N'
    f = zipf_frequency(l, 'en')
    return '3' if f >= 4.2 else '4' if f >= 3.5 else '5'
