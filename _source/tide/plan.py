from words import G
NEW = {
1: "grip modest mold tick fig lad inhabitant superb tender",
2: "proposal committee completion partially portfolio turnover fiscal gross suite instruct",
3: "conduct consent practitioner essence intent stun sympathy particle spectrum",
4: "ion finite quadrillion commodity toss inventory embryo",
5: "coalition activist nomination editorial allegation stance ideology prominent endorse boast",
6: "speculation dividend hedge blast render seize solely",
7: "cathedral venue priest worship verse deputy respondent legislative",
8: "compliance constitutional constitution plaintiff regime behalf induce discrimination",
9: "congressional democrat counterpart donor clip circuit raid par distribution",
10: "repertoire ma intimate nasty thoroughly bundle monument",
11: "consensus recession continent",
}
NEW = {k: v.split() for k, v in NEW.items()}
allw = [w for k in ('b2','b1','ac','a') for w in G[k]]
got = [w for v in NEW.values() for w in v]
print('missing', set(allw)-set(got), 'extra', set(got)-set(allw), 'dup', len(got)-len(set(got)), len(got))
# reviews: each word comes back 2 and 5 chapters later (capped at 12); the finale reviews whatever has only 1 review
REV = {c: [] for c in range(1, 13)}
for c, ws in NEW.items():
    for w in ws:
        for d in (2, 4):
            t = min(c + d, 12)
            if w not in REV[t]: REV[t].append(w)
for c in range(1, 13): print(c, len(NEW.get(c, [])), len(REV[c]), len(NEW.get(c, []))+len(REV[c]))
import json; json.dump({'new': NEW, 'rev': REV}, open('plan.json', 'w'))
