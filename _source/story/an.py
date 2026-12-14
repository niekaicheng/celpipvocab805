import re, json, subprocess, sys
def load(fn):
    s=open(fn,encoding='utf-8').read()
    a=s.index('const PASSAGES = ['); import re as _r
    m=_r.compile(r'\n\s*\];').search(s,a)
    while True:
        js='module.exports = '+s[a+len('const PASSAGES = '):m.end()]
        open('D:/games/celpipvocab805/_source/tmp/p.js','w').write(js)
        if subprocess.run(['node','-e','require("/tmp/p.js")'],capture_output=True).returncode==0: break
        m=_r.compile(r'\n\s*\];').search(s,m.end())
    open('D:/games/celpipvocab805/_source/tmp/p.js','w').write(js)
    out=subprocess.run(['node','-e','''const P=require("/tmp/p.js");console.log(JSON.stringify(P.map(p=>({id:p.id,title:p.title,sub:p.subtitle,vocab:p.vocab.map(v=>v.word),text:p.paragraphs.join(" ")}))))'''],capture_output=True,text=True)
    if out.returncode: print(out.stderr[:500]); sys.exit()
    return json.loads(out.stdout)
for fn in sys.argv[1:]:
    P=load(fn); print('==',fn,len(P),'chapters')
    allw=set(); totw=0; toth=0
    for p in P:
        words=len(re.findall(r"[A-Za-z']+",p['text']))
        hits=0; present=0
        for w in p['vocab']:
            n=len(re.findall(r'\b'+re.escape(w)+r'\b',p['text'],re.I)); hits+=n; present+= n>0
        allw|=set(x.lower() for x in p['vocab']); totw+=words; toth+=hits
        print(f"{p['id']:10} words={words:5} vocab={len(p['vocab']):3} present={present:3} density={hits/max(words,1)*100:5.1f}%  {p['title'][:40]}")
    print('TOTAL words',totw,'vocab hits',toth,'density %.1f%%'%(toth/totw*100),'unique',len(allw))
