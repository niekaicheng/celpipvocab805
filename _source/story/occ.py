import json,re
from split import split
P=json.load(open('passages_new.json'))
def occurrences():
    out=[]
    for p in P:
        sents=[s for para in p['paragraphs'] for s in split(para) if s.strip()]
        zh=[z for zs in p['zhs'] for z in zs]
        voc=sorted(p['vocab'],key=lambda v:-len(v['word']))
        for i,s in enumerate(sents):
            taken=[]
            for v in voc:
                for m in re.finditer(r'\b('+re.escape(v['word'])+r')\b',s,re.I):
                    if any(not(m.end()<=a or m.start()>=b) for a,b in taken): continue
                    taken.append((m.start(),m.end())); out.append(dict(ch=p['id'],i=i,word=v['word'],form=m.group(0),meaning=v['meaning'],en=s,zh=zh[i]))
    return out
if __name__=='__main__':
    o=occurrences(); print(len(o)); import collections; print(collections.Counter(len([x for x in o if x['ch']==c]) for c in {x['ch'] for x in o}).most_common(3))
    json.dump(o,open('occ.json','w'),ensure_ascii=False)
