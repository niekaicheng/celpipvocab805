import json,glob,re,os
H=os.environ['HOME']
SK=re.compile(r'url|image|id$|audio|media|zh',re.I)
def strings(o,key=''):
    if isinstance(o,str):
        if not SK.search(key) and 'http' not in o and not re.search(r'[一-鿿]',o): yield o
    elif isinstance(o,dict):
        for k,v in o.items(): yield from strings(v,k)
    elif isinstance(o,list):
        for v in o: yield from strings(v,key)
TEXTS={}
for t in range(1,11):
    seen=set(); parts=[]
    for f in sorted(glob.glob(f'{H}/mnt/celpip-practice/data/test_{t}/*/*.json')):
        if 'dictation' in f: continue   # same audio as the transcripts; skip so words are not counted twice
        for s in strings(json.load(open(f))):
            if s not in seen: seen.add(s); parts.append(s)
    TEXTS[str(t)]=' '.join(parts)
