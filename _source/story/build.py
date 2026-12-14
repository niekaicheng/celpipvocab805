import json, re, sys, os
from split import split
from assign import ASSIGN, MOVE805

V3 = json.load(open('D:/games/celpipvocab805/_source/story/v3cur.json'))
P = {p['id']: p for p in V3}
NEW = json.load(open('D:/games/celpipvocab805/_source/story/newwords.json'))
CLUES = [("p25", "green stone dice"), ("p7", "Post-construction status"), ("p7", "pulling the sea toward it"),
         ("p7", "promised us a hospital"), ("p12", "He took papers"), ("p12", "He works with us"),
         ("p12", "The broken lights were not random"), ("p15", "I saw who threw it"), ("p28", "slim scarlet bottle"),
         ("p28", "Pier Six warehouse"), ("p26", "a lab beside a marsh"), ("p7", "iron box"),
         ("dream2", "huge strange creatures"), ("memory3", "telescope"), ("p17", "loose mudguard"),
         ("p20", "A third, the old records say")]
wc = lambda t: len(re.findall(r"[A-Za-z']+", t))


def vocab_words(cid):
    moved_out = {w for tgt, lst in MOVE805.items() for src, ws in lst for w in ws if src == cid}
    own = [v['word'] for v in P[cid]['vocab'] if v['word'] not in moved_out]
    moved_in = [w for src, ws in MOVE805.get(cid, []) for w in ws]
    return own, moved_in, ASSIGN.get(cid, [])


def hits(text, w):
    return len(re.findall(r'\b' + re.escape(w) + r'\b', text, re.I))


def parse(cid):
    lines = open(f'D:/games/celpipvocab805/_source/story/ch/{cid}.txt', encoding='utf-8').read().split('\n')
    paras, cur = [], None
    for ln in lines:
        ln = ln.rstrip()
        if not ln.strip():
            continue
        if ln.startswith('##'):
            cur = []
            paras.append(cur)
            continue
        m = re.match(r'^\[(\d+)\]\s*(.*)$', ln)
        shot = int(m.group(1)) if m else None
        body = m.group(2) if m else ln
        if '||' not in body:
            raise SystemExit(f'{cid}: missing || in: {ln}')
        en, zh = [x.strip() for x in body.split('||', 1)]
        if cur is None:
            cur = []
            paras.append(cur)
        cur.append((en, zh, shot))
    return paras


def check(cid, verbose=True):
    paras = parse(cid)
    old = P[cid]
    own, mi, nw = vocab_words(cid)
    errs = []
    n = 0
    newshots, shotimg = [], []
    for k, para in enumerate(paras):
        joined = ' '.join(e for e, _, _ in para)
        pieces = [x.strip() for x in split(joined)]
        if pieces != [e for e, _, _ in para]:
            errs.append(f'P{k} split mismatch: {pieces}')
        for e, z, s in para:
            n += 1
            if not z:
                errs.append(f'no zh: {e}')
            if s:
                newshots.append(n)
                shotimg.append(s)
    if [x for x in shotimg if x < 100] != old['shots']:   # 1xx = shots added later for new scenes
        errs.append(f'shots {shotimg} != {old["shots"]}')
    text = ' '.join(' '.join(e for e, _, _ in p) for p in paras)
    allw = own + mi + nw
    miss = [w for w in allw if not hits(text, w)]
    if miss:
        errs.append(f'missing words: {miss}')
    for c, kw in CLUES:
        if c == cid and kw.lower() not in text.lower():
            errs.append(f'clue phrase missing: {kw}')
    h = sum(hits(text, w) for w in allw)
    words = wc(text)
    if verbose:
        print(f'{cid}: words {wc(" ".join(old["paragraphs"]))}->{words} vocab {len(allw)} density {h / max(words, 1) * 100:.1f}% sents {n}' + ('' if not errs else '  <<ERRORS>>'))
        for e in errs:
            print('   ', e)
    return dict(paras=[' '.join(e for e, _, _ in p) for p in paras], zhs=[[z for _, z, _ in p] for p in paras],
                translations=[''.join(z for _, z, _ in p) for p in paras], shots=newshots, shotImg=shotimg,
                vocab=allw, words=words, hits=h, ok=not errs)


if __name__ == '__main__':
    ids = sys.argv[1:] or [p['id'] for p in V3 if os.path.exists(f'D:/games/celpipvocab805/_source/story/ch/{p["id"]}.txt')]
    tw = th = 0
    for cid in ids:
        r = check(cid)
        tw += r['words']; th += r['hits']
    print(f'TOTAL words {tw} hits {th} density {th / max(tw, 1) * 100:.1f}%')
