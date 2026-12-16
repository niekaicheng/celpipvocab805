import json,re,sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from cnt2 import inflect
def run(TEXTS,F):
    F={k.lower():v for k,v in F.items() if ' ' not in k and k!='accord'}
    groups={'hi':[w for w,v in F.items() if v['tests']>=4],'mid':[w for w,v in F.items() if 2<=v['tests']<=3],'low':[w for w,v in F.items() if v['tests']==1]}
    B={'go','even','though','through','rather'}
    groups['basic']=[w for w in groups['hi'] if w in B]; groups['hi']=[w for w in groups['hi'] if w not in B]
    form={}
    for g,ws in groups.items():
        for w in ws:
            for f in set(inflect(w))|{w}: form.setdefault(f.lower(),g)
    res={}
    for t,txt in TEXTS.items():
        toks=re.findall(r"[a-z]+(?:'[a-z]+)?",txt.lower())
        c={'hi':0,'mid':0,'low':0,'basic':0}
        for x in toks:
            g=form.get(x)
            if g: c[g]+=1
        res[t]={'tokens':len(toks),**c}
    return res
