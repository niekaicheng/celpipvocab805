import json, re, subprocess, copy
from build import check, V3, P, NEW, hits
from assign import ASSIGN, MOVE805
from split import split

zh540 = {}
for l in open('zh540.txt', encoding='utf-8'):
    w, z = l.rstrip('\n').split(' || ', 1); zh540[w] = z

VMAP = json.load(open('D:/games/celpipvocab805/_source/story/vmap.json'))
entry805 = {v['word']: v for p in V3 for v in p['vocab']}
out = []
for p in V3:
    cid = p['id']
    r = check(cid, verbose=False)
    assert r['ok'], cid
    q = copy.deepcopy(p)
    q['paragraphs'] = r['paras']; q['zhs'] = r['zhs']; q['translations'] = r['translations']
    q['shots'] = r['shots']; q['shotImg'] = r['shotImg']
    # sentence list with zh for story examples
    sents = []
    for para, zs in zip(r['paras'], r['zhs']):
        for s, z in zip([x.strip() for x in split(para)], zs):
            sents.append((s, z))
    moved_out = {w for _, lst in MOVE805.items() for src, ws in lst for w in ws if src == cid}
    vocab = [v for v in p['vocab'] if v['word'] not in moved_out]
    for src, ws in MOVE805.get(cid, []):
        vocab += [copy.deepcopy(entry805[w]) for w in ws]
    for w in ASSIGN.get(cid, []):
        n = NEW[w.lower()]
        story = next(((s, z) for s, z in sents if re.search(r'\b' + re.escape(w) + r'\b', s, re.I)), None)
        ex = []
        if n['ex']:
            ex.append([n['ex'], n['exzh'] if n['src'] == '159' else zh540[n['word']]])
        if story:
            ex.append([story[0], story[1]])
        vocab.append({'word': n['word'], 'meaning': n['meaning'], 'ex': ex, 'src': n['src'], 'vimg': VMAP[n['word']]})
    q['vocab'] = vocab
    nv = len(vocab)
    if 'subtitle' in q: q['subtitle'] = re.sub(r'\d+ words$', f'{nv} words', q['subtitle'])
    if 'subtitle_zh' in q: q['subtitle_zh'] = re.sub(r'\d+ 词$', f'{nv} 词', q['subtitle_zh'])
    out.append(q)
tot = sum(len(q['vocab']) for q in out)
uniq = len({v['word'].lower() for q in out for v in q['vocab']})
print('chapters', len(out), 'vocab entries', tot, 'unique', uniq)
json.dump(out, open('passages_new.json', 'w'), ensure_ascii=False, indent=2)
