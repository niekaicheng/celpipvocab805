# Round-3 review sheets: only the g/h/i candidates of pictures not yet picked, 10 rows per sheet.
import json, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lines2_pick as L
I = json.load(open(os.path.join(L.ROOT, 'sd', 'prompts_lines2_r3.json'), encoding='utf-8'))
picked = json.load(open(os.path.join(L.HERE, 'lines2_picks.json'), encoding='utf-8'))
by = {}
for it in I: by.setdefault(it['target'], []).append(it)
rows = []
for t, its in by.items():
    if picked.get(t) not in (None, '-', ''): continue
    rows.append((t.replace('.jpg', ''), its[0].get('en', ''), [os.path.join(L.IMG, it['file']) for it in its]))
order = {}
json.dump([r[0] for r in rows], open(os.path.join(L.SHEETS, 'r3_order.json') if os.path.isdir(L.SHEETS) else '/dev/null', 'w'))
os.makedirs(L.SHEETS, exist_ok=True)
json.dump([r[0] for r in rows], open(os.path.join(L.SHEETS, 'r3_order.json'), 'w'))
for n in range(0, len(rows), 10):
    L.sheet(rows[n:n + 10], os.path.join(L.SHEETS, f'r3_{n // 10 + 1:03d}.jpg'), ['g', 'h', 'i'])
print(len(rows), 'pictures,', (len(rows) + 9) // 10, 'sheets')
missing = [p for r in rows for p in r[2] if not os.path.exists(p)]
print('missing candidates', len(missing), missing[:5])
