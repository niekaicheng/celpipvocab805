# 生成词汇分配表：python3 make_alloc_md.py  （在 _source/lines/alloc 目录下运行）
import json, re, runpy, os
HERE = os.path.dirname(os.path.abspath(__file__)); SRC = os.path.join(HERE, '..', '..')
def meanings(line):
    raw = runpy.run_path(os.path.join(SRC, line, 'meanings2.py'))['RAW']
    M = {}
    for l in raw.strip().split('\n'):
        if '|' in l: w, m = l.split('|', 1); M[w.strip()] = m.strip()
    return M
out = ['# 第二、三部词汇分配表（2026-12-16 草案）', '',
       '> 按新大纲（Tide v4、Clear v3）把要学的词重新分到各章：每个词放在它最自然出现的场景里。每章写正文时，每个新词出现至少两次（本章一次，下一章复习一次）。', '']
for line, f, title, lv in (('clear', 'clear_alloc.py', 'Clear Harbour 晴港线（≤B1，142 词，第 11–18 章）', 'B1'),
                           ('tide', 'tide_alloc.py', 'Tide Harbour 潮港线（≤B2，514 词，第 13–30 章）', 'B2')):
    os.chdir(HERE); g = runpy.run_path(f); A = g['A']; M = meanings(line)
    out += ['## ' + title, '']
    plan = {}
    for ch, (scene, ws) in A.items():
        words = [w.replace('_', ' ') for w in ws.split()]
        plan[f'{line[0]}{ch}'] = words
        out += [f'### 第 {ch} 章 · {len(words)} 词', '', f'**场景：** {scene}', '',
                '、'.join(f'{w}（{M.get(w, "").split(" ", 1)[-1]}）' for w in words), '']
    json.dump(plan, open(os.path.join(HERE, f'{line}_alloc.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
open(os.path.join(SRC, '..', 'word_allocation_v4.md'), 'w', encoding='utf-8').write('\n'.join(out))
print('ok')
