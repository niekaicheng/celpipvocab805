import sys, json, re, os
sys.argv = [sys.argv[0], sys.argv[1]]
LINE = sys.argv[1]
exec(open(os.path.expanduser('~/work/build/build_line.py')).read().split('# ---------- tags ----------')[0])
NAMEZ = '潮港线 Tide Harbour（≤B2）' if LINE == 'tide' else '晴港线 Clear Harbour（≤B1）'
L = [f'# Maple Harbour · {NAMEZ} · 全文（中英对照）\n', '> 目标词加粗；每章末尾列出本章新词和复习词。网页版见 ' + f'`{LINE}.html`' + '。\n']
for c in CH:
    n = c['n']; new = NEW.get(n, []) if n else []
    L.append(f"## {c['T'][0]}｜{c['T'][1]}" + (f"（{c['T'][2]}）" if c['T'][2] else '') + '\n')
    for p in c['paras']:
        for en, zh in p:
            si = c['sents'].index((en, zh))
            e = en
            for f in sorted({f for w, f in c['hits'][si]}, key=len, reverse=True):
                e = re.sub(r'(?<![\w*])(' + re.escape(f) + r')(?![\w*])', r'**\1**', e, count=1)
            L.append(f'{e}  \n{zclean(zh)}\n')
        L.append('')
    words = []
    for h in c['hits']:
        for w, f in h:
            if w not in words: words.append(w)
    nw = [w for w in words if w in new]; rv = [w for w in words if w not in new]
    if nw: L.append('**新词：** ' + '，'.join(f'{w}（{MEAN.get(w, "")}）' for w in nw) + '\n')
    if rv: L.append('**复习：** ' + ', '.join(rv) + '\n')
    L.append('---\n')
open(os.path.expanduser(f'~/work/out/{LINE}_harbour.md'), 'w', encoding='utf-8').write('\n'.join(L))
print('md', LINE, len('\n'.join(L)))
