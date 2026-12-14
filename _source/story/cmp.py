import json,subprocess,re
exec(open('an.py').read().split("for fn in sys.argv")[0].replace("import re, json, subprocess, sys","import re, json, subprocess, sys"))
A={p['id']:set(w.lower() for w in p['vocab']) for p in load('/mnt/user-data/uploads/celpipvocab805/index.html')}
B={p['id']:set(w.lower() for w in p['vocab']) for p in load('/mnt/user-data/uploads/celpipvocab805/index_v3.html')}
same=0
for k in A:
    if A[k]: 
        inter=len(A[k]&B.get(k,set())); same+=inter
        if inter!=len(A[k]): print(k,len(A[k]),'kept',inter)
print('kept in same chapter',same,'of',sum(len(v) for v in A.values()))
