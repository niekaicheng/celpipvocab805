import json,re,glob,os
dec=json.JSONDecoder()
def jat(s,marker):
    i=s.index(marker)+len(marker)
    while s[i] in ' \n=': i+=1
    return dec.raw_decode(s,i)[0]
F={}
for p in ['_source/tmp/freq_story.json','vocabularyB1-B2/_tools/freq.json']:
    F.update(json.load(open(p,encoding='utf-8')))
F.pop('accord',None)
F={k.lower():v for k,v in F.items()}
W={}
def rec(w):
    k=w.lower()
    if k not in F or F[k]['tests']<2: return None
    if k not in W: W[k]={'w':w,'t':F[k]['tests'],'n':F[k]['n'],'which':F[k]['which'],'zh':'','ex':'','exZh':'','loc':[]}
    return W[k]
LINES=[('index.html','Tidelight'),('tide.html','Tide'),('clear.html','Clear')]
for f,name in LINES:
    s=open(f,encoding='utf-8').read(); P=jat(s,'const PASSAGES')
    for ch in P:
        tab=re.sub(r'^[^\w]+','',ch.get('tab',ch['id'])).strip()
        for v in ch.get('vocab',[]) or []:
            r=rec(v['word'])
            if not r: continue
            if not r['zh']: r['zh']=v.get('meaning','')
            if not r['ex'] and v.get('ex'): r['ex'],r['exZh']=v['ex'][0][0],(v['ex'][0][1] if len(v['ex'][0])>1 else '')
            L={'line':name,'id':ch['id'],'label':tab,'href':f+'#'+ch['id']}
            if L not in r['loc']: r['loc'].append(L)
B='vocabularyB1-B2/'
def addday(d,w,zh,ex,exzh,href):
    r=rec(w)
    if not r: return
    if zh: r['zh']=zh  # daily-word meaning is more complete
    if ex and not r['ex']: r['ex'],r['exZh']=ex,exzh
    r['loc'].insert(0,{'line':'Day','id':str(d),'label':'Day %d'%d,'href':B+href})
for d,fn in [(1,'celpip_clb_7_day_1_b1_16.html'),(2,'celpip_clb_7_day_2_b1.html'),(3,'CELPIP_CLB7_Day3.html')]:
    s=open(B+fn,encoding='utf-8').read()
    for m in re.finditer(r'word:\s*"([^"]+)",[\s\S]*?zh:\s*"([^"]*)"[\s\S]*?example:\s*"([^"]*)",\s*exampleZh:\s*"([^"]*)"',s):
        addday(d,m.group(1),m.group(2),m.group(3),m.group(4),fn)
s=open(B+'data/day04.js',encoding='utf-8').read()
for m in re.finditer(r'"word": "([^"]+)",[\s\S]*?"zh": "([^"]*)"[\s\S]*?"example": "([^"]*)",\s*"exampleZh": "([^"]*)"',s): addday(4,m.group(1),m.group(2),m.group(3),m.group(4),'day04.html')
import subprocess
DD=json.loads(subprocess.check_output(['node','-e','const fs=require("fs"),vm=require("vm");const o={};for(let d=5;d<=60;d++){const c={window:{}};vm.runInNewContext(fs.readFileSync("vocabularyB1-B2/_tools/src/day"+String(d).padStart(2,"0")+".js","utf8"),c);o[d]=c.window.DAY_DATA.words.map(x=>({word:x.word,zh:x.zh,ex:Array.isArray(x.ex)?x.ex[0]:x.ex,exZh:Array.isArray(x.exZh)?x.exZh[0]:x.exZh}))}console.log(JSON.stringify(o))']))
for d in range(5,61):
    for x in DD[str(d)]: addday(d,x['word'],x.get('zh',''),x.get('ex') or '',x.get('exZh') or '','day%02d.html'%d)
ZH_FIX={'contract':'合同（考试里最常见）；感染（疾病）；收缩'}
for k,v in ZH_FIX.items():
    if k in W: W[k]['zh']=v
out=sorted(W.values(),key=lambda r:(-r['t'],-r['n'],r['w'].lower()))
json.dump(out,open('_source/review/review_words.json','w',encoding='utf-8'),ensure_ascii=False)
hi=[r for r in out if r['t']>=4]; mid=[r for r in out if r['t']<4]
print(len(out),len(hi),len(mid),'noloc',sum(1 for r in out if not r['loc']),'nozh',[r['w'] for r in out if not r['zh']][:10])
print([ (r['w'],r['t'],[l['label'] for l in r['loc']][:3]) for r in hi[:12]])
