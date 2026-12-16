import json,sys
out={}
for f in sys.argv[2:]:
    for ln in open(f,encoding='utf-8'):
        ln=ln.strip()
        if not ln or ln.startswith('#'): continue
        p=ln.split('|')
        assert len(p)==4,(f,ln[:60])
        w=p[0].strip()
        def trip(s,n):
            r=[]
            for it in s.split(';'):
                it=it.strip()
                if not it: continue
                q=[x.strip() for x in it.split('=')]
                while n==3 and 0<len(q)<3: q.append('')
                assert len(q)==n,(w,it)
                r.append(q)
            return r
        conf=trip(p[2],3)
        for c in conf:
            if ' vs. ' in c[0]: c[0]=c[0].split(' vs. ')[1].strip()
        out[w]={'syn':trip(p[1],3),'conf':conf,'phr':trip(p[3],2)}
old=json.load(open(sys.argv[1],encoding='utf-8')) if __import__('os').path.exists(sys.argv[1]) else {}
old.update(out)
json.dump(old,open(sys.argv[1],'w',encoding='utf-8'),ensure_ascii=False,indent=0)
print(len(out),'words;',len(old),'total')
