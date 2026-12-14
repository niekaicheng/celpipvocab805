import json,re
from split import split
from pilot import PILOT
P={p['id']:p for p in json.load(open('v3.json'))}
wc=lambda t:len(re.findall(r"[A-Za-z']+",t))
def has(t,w): return len(re.findall(r'\b'+re.escape(w)+r'\b',t,re.I))
res={}
for cid,d in PILOT.items():
    old=P[cid]; vocab=[v['word'] for v in old['vocab']]+[w for _,ws in d['add'] for w in ws]
    paras=[' '.join(e for e,_,_ in para) for para in d['paras']]
    errs=[]; n=0; newshots=[]; oldshots=[]
    for k,para in enumerate(d['paras']):
        pieces=[x.strip() for x in split(paras[k])]
        if pieces!=[e for e,_,_ in para]: errs.append((k,pieces,[e for e,_,_ in para]))
        for e,z,s in para:
            n+=1
            if s: newshots.append(n); oldshots.append(s)
    if oldshots!=old['shots']: errs.append(('shots',oldshots,old['shots']))
    text=' '.join(paras); miss=[w for w in vocab if not has(text,w)]
    hits=sum(has(text,w) for w in vocab)
    ot=' '.join(old['paragraphs']); oh=sum(has(ot,w['word']) for w in old['vocab'])
    print(f"{cid}: sents {sum(len(split(x)) for x in old['paragraphs'])}->{n}  words {wc(ot)}->{wc(text)}  vocab {len(old['vocab'])}->{len(vocab)}  density {oh/wc(ot)*100:.1f}%->{hits/wc(text)*100:.1f}%  missing={miss}")
    for e in errs: print('  ERR',e)
    res[cid]=dict(paras=paras,zhs=[[z for _,z,_ in p] for p in d['paras']],translations=[''.join(z for _,z,_ in p) for p in d['paras']],shots=newshots,shotImg=oldshots,vocab=vocab,words=wc(text),hits=hits)
json.dump(res,open('pilot_out.json','w'),ensure_ascii=False,indent=1)
