# 故事修订后，把已生成的插图挪到新的句子编号上（只运行一次）
import json, os, shutil
HERE = os.path.dirname(os.path.abspath(__file__))
IMG = os.path.join(HERE, '..', 'images')
MARK = os.path.join(IMG, '_fix_applied.txt')
if os.path.exists(MARK):
    print('已经执行过重命名，跳过。')
else:
    plan = json.load(open(os.path.join(HERE, 'fix_renames.json'), encoding='utf8'))
    tmp = os.path.join(IMG, '_fixtmp'); old = os.path.join(IMG, '_old_fix')
    os.makedirs(tmp, exist_ok=True); os.makedirs(old, exist_ok=True)
    for f in plan['removed']:
        p = os.path.join(IMG, f)
        if os.path.exists(p): shutil.move(p, os.path.join(old, f))
    moved = []
    for a, b in plan['renames']:
        p = os.path.join(IMG, a)
        if os.path.exists(p): shutil.move(p, os.path.join(tmp, a)); moved.append((a, b))
    for a, b in moved:
        shutil.move(os.path.join(tmp, a), os.path.join(IMG, b))
    os.rmdir(tmp)
    open(MARK, 'w').write('done')
    print(f'重命名 {len(moved)} 张，旧图 {len(plan["removed"])} 张移到 images\\_old_fix')
