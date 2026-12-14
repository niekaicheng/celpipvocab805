import sys, json, os, importlib
LINE = sys.argv[1]; H = os.path.expanduser('~')
sys.path.insert(0, f'{H}/work/build'); B = importlib.import_module(f'bible_{LINE}')
P = json.load(open(f'{H}/work/src/{LINE}/plan.json'))
rng = range(13, 29) if LINE == 'tide' else range(11, 15)
pfx = 't' if LINE == 'tide' else 'c'
L = ['\n\n## 第二部（2026-12 新增）\n']
if LINE == 'tide':
    L.append('> 接在风暴之后，16 章（第 13–28 章），写进你筛出的 **313 个 B2 词 + 17 个学术词**（共 330 个）。每个词出现两次：首次出场，两章后复习一次（最后两章的词在第 28 章复习）。全部章节分级检查：超过 B2 的词为 0。\n')
    L.append('> 站读只在第 16、26 章出现；除了站读，这条线里的人不知道别的城的存在。\n')
else:
    L.append('> 接在风暴之后，4 章（第 11–14 章），写进你筛出的 **66 个 B1 词**。第 11–13 章每章 22 个新词，下一章复习一次；第 14 章复习第 13 章的词。全部章节分级检查：超过 B1 的词为 0。\n')
    L.append('> 站读只在第 13 章出现；除了站读，这条线里的人不知道别的城的存在。\n')
for n in rng:
    cid = f'{pfx}{n}'; t = B.TITLES[cid]
    L.append(f'### {t[0]}｜{t[1]}\n')
    L.append(t[2] + '\n')
    nw = P['new'].get(str(n), []); rv = P['rev'].get(str(n), [])
    L.append(f'- **新词（{len(nw)}）：** ' + (', '.join(nw) if nw else '无'))
    L.append(f'- **复习（{len(rv)}）：** ' + (', '.join(rv) if rv else '无') + '\n')
open(f'{H}/work/out/{LINE}_outline_part2.md', 'w', encoding='utf-8').write('\n'.join(L))
print('ok')
