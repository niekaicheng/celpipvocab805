# 把 review_<line>.py 里的复习段插进 v4 章节文件（只插一次：已插过的章节会跳过）
import json, runpy, sys
line = sys.argv[1]
D = runpy.run_path(f'review_{line}.py')
def fmt(t): return '(' + json.dumps(t[0], ensure_ascii=False) + ', ' + json.dumps(t[1], ensure_ascii=False) + '),'
for key, after_first in (('R', True), ('SELF', False)):
    for n, block in D[key].items():
        p = f'{line}/ch/c{n:02d}.py'; lines = open(p, encoding='utf-8').read().split('\n')
        if fmt(block[0]) in lines: print('skip', n); continue
        idx = [i for i, l in enumerate(lines) if l.strip() == '"##",']
        at = idx[0] + 1 if after_first else idx[-1]
        new = [fmt(t) for t in block] + ['"##",']
        lines[at:at] = new
        open(p, 'w', encoding='utf-8').write('\n'.join(lines)); print('ok', n, len(block))
