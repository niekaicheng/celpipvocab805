import json, re, subprocess
from split import split
OLD = {p['id']: p for p in json.load(open(__import__('sys').argv[1]))}
NEW = json.load(open('passages_new.json'))
def sents(p): return [x.strip() for para in p['paragraphs'] for x in split(para)]
def zhs(p): return [z for zs in p['zhs'] for z in zs]
remap = {}
for p in NEW:
    o, n = sents(OLD[p['id']]), sents(p)
    pos = {}
    j = 0
    for i, s in enumerate(o):            # old sentences keep their order; new ones are only inserted
        while n[j] != s: j += 1
        pos[i] = j; j += 1
    remap[p['id']] = (pos, len(n), n, zhs(p))
    assert len(zhs(p)) == len(n)
print('inserted', sum(len(v[2]) - len(v[0]) for v in remap.values()))

s = open('v3_out.html', encoding='utf-8').read()
# 1) PASSAGES
a = s.index('const PASSAGES = [')
m = re.compile(r'\n\s*\];').search(s, a)
while True:
    open('D:/games/celpipvocab805/_source/tmp/pp.js', 'w').write('module.exports = ' + s[a + len('const PASSAGES = '):m.end()])
    if subprocess.run(['node', '-e', 'require("/tmp/pp.js")'], capture_output=True).returncode == 0: break
    m = re.compile(r'\n\s*\];').search(s, m.end())
s = s[:a] + 'const PASSAGES = ' + json.dumps(NEW, ensure_ascii=False, indent=2) + ';' + s[m.end():]
# 2) ZH_VOCAB is per sentence: move each entry to the sentence's new position
a = s.index('const ZH_VOCAB = ') + len('const ZH_VOCAB = ')
zv, end = json.JSONDecoder().raw_decode(s[a:])
for cid, lst in zv.items():
    pos, n, _, _ = remap[cid]
    out = [[] for _ in range(n)]
    for i, e in enumerate(lst): out[pos[i]] = e
    zv[cid] = out
s = s[:a] + json.dumps(zv, ensure_ascii=False) + s[a + end:]
open('v3_out.html', 'w', encoding='utf-8').write(s)

# 3) word index data
d = json.load(open('vidx_data.json'))
CH = d['chapters']
for w in d['words']:
    cid = CH[w['c']]['id']; pos, n, ns, nz = remap[cid]
    seen = set()
    for o in w['o']:
        o[0] = pos[o[0]]; seen.add(o[0])
    for k, t in enumerate(ns):          # the word in a newly written sentence
        if k not in seen and k not in pos.values() and re.search(r'\b' + re.escape(w['w']) + r'\b', t, re.I):
            mm = re.search(r'\b' + re.escape(w['w']) + r'\b', t, re.I)
            w['o'].append([k, t, nz[k], mm.group(0), '']); print('new occurrence', w['w'], cid)
    w['o'].sort(key=lambda o: o[0])
json.dump(d, open('vidx_data.json', 'w'), ensure_ascii=False)
t = open('vidx_template.html', encoding='utf-8').read()
open('vocab_index_out.html', 'w', encoding='utf-8').write(t.replace('__DATA__', json.dumps(d, ensure_ascii=False)))
print('ok')
