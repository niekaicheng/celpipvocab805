import sys, re
spec = open(sys.argv[1], encoding='utf-8').read().split('\n')
cid = None; ops = {}
for ln in spec:
    if not ln.strip(): continue
    if ln.startswith('@ '): cid = ln[2:].strip(); ops.setdefault(cid, []); continue
    if ln.startswith('- '): ops[cid].append(('D', ln[2:].strip(), None)); continue
    if ln.startswith('= '):
        pre, new = ln[2:].split(' => ', 1); ops[cid].append(('R', pre.strip(), new.strip())); continue
    raise SystemExit('bad line: ' + ln)
for cid, lst in ops.items():
    fn = f'D:/games/celpipvocab805/_source/story/ch/{cid}.txt'
    lines = open(fn, encoding='utf-8').read().split('\n')
    for op, pre, new in lst:
        idx = [i for i, l in enumerate(lines) if re.sub(r'^\[\d+\]\s*', '', l).startswith(pre)]
        if len(idx) != 1: raise SystemExit(f'{cid}: {len(idx)} matches for: {pre}')
        i = idx[0]
        m = re.match(r'^(\[\d+\]\s*)', lines[i]); tag = m.group(1) if m else ''
        if op == 'D':
            if tag: raise SystemExit(f'{cid}: refusing to delete key line: {pre}')
            lines.pop(i)
        else:
            lines[i] = tag + new
    # drop empty paragraphs
    out = []
    for l in lines:
        if l.startswith('##') and out and out[-1].startswith('##'): continue
        out.append(l)
    while out and not out[-1].strip(): out.pop()
    if out and out[-1].startswith('##'): out.pop()
    open(fn, 'w', encoding='utf-8').write('\n'.join(out) + '\n')
print('applied', list(ops))
