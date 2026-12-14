import os
import sys,json,importlib,re
line,n=sys.argv[1],int(sys.argv[2])
sys.argv=[sys.argv[0]]
sys.path.insert(0,os.path.abspath(f'src/{line}'))
import os; sys.path.insert(0,os.path.abspath(f'src/{line}')); os.chdir(f'src/{line}')
m=importlib.import_module('chk')
r=m.run(n)
mod=importlib.import_module(f'c{n:02d}')
# zh markup check
PL=json.load(open('plan.json')); tg=set(PL['new'].get(str(n),[]))|set(PL['rev'].get(str(n),[]))
marked=set()
for s in mod.S:
    if s=='##': continue
    for ph,w in re.findall(r'【([^|】]+)\|([^】]+)】',s[1]):
        if w not in m.ALLT: print('BAD zh tag',w)
        marked.add(w)
print('zh-unmarked targets:',sorted(tg-marked))
print('hits>0 extra (not target this ch):',sorted(set(r['hits'])-tg))
