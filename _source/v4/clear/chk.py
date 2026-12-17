import sys, json, re, spacy, collections, importlib, glob
sys.path.insert(0, 'D:/games/celpipvocab805/_source/levels'); sys.path.insert(0, 'D:/games/celpipvocab805/_source/v4/clear/ch')
from lvl import lvl
nlp = spacy.load('en_core_web_sm')
nlp.tokenizer.add_special_case('wed', [{'ORTH': 'wed'}])
P = json.load(open('D:/games/celpipvocab805/_source/story/passages_new.json'))
book = {}
for p in P:
    for v in p['vocab']:
        ls = [t.lemma_.lower() for t in nlp(v['word'])]
        if len(ls) == 1: book[ls[0]] = v['word']
PL = json.load(open('D:/games/celpipvocab805/_source/v4/clear/plan.json'))
WORLD = {'fog', 'tide', 'dice', 'attic', 'tidelight', 'marsh', 'bay', 'glow', 'sailor', 'notebook', 'mud'}
OKW = {'kite', 'tired', 'wheelchair', 'councillor', 'grey', 'floodwall', 'shone', 'shine', 'downstair', 'downstairs', 'politic', 'saltgrass', 'raj', 'ours', 'third', 'martin', 'eleanor'}
O = '123N45'; NAME = {'1': 'A1–A2', '2': 'B1', '3': 'B2', 'N': 'Acad', '4': 'C1', '5': 'C2+'}
ALLT = {w for v in PL['new'].values() for w in v}
ALIAS = {'smoked': 'smoke', 'glowing': 'glow', 'accustomed': 'accustom', 'unified': 'unify', 'exaggerated': 'exaggerate', 'clung': 'cling', 'knitting': 'knit', 'mistook': 'mistake', 'sewn': 'sew', 'appal': 'appall', 'appalled': 'appall', 'antibodie': 'antibody', 'singe': 'sing', 'enzymes': 'enzyme'}
def lem(t):
    l = t.lemma_.lower()
    l = ALIAS.get(l, l)
    return l
def run(n):
    m = importlib.import_module(f'c{n:02d}')
    sents = [s[0] for s in m.S if s != '##']
    doc = nlp(' '.join(sents))
    tgt = set(PL['new'].get(str(n), [])) | set(PL['rev'].get(str(n), []))
    cnt = collections.Counter(); bad = collections.OrderedDict(); bk = set(); words = 0; lv = collections.Counter()
    for t in doc:
        if not t.is_alpha: continue
        words += 1
        l = lem(t); tx = t.text.lower()
        hitw = l if l in ALLT else tx if tx in ALLT else None
        if hitw: cnt[hitw] += 1; continue
        if t.pos_ == 'PROPN' or t.ent_type_ in ('PERSON', 'GPE', 'ORG', 'FAC', 'LOC'): continue
        if t.pos_ not in ('NOUN', 'VERB', 'ADJ', 'ADV'): continue
        if l in WORLD or l in OKW: continue
        v = lvl(l); lv[v] += 1
        if v in ('3', 'N', '4', '5'): bad[l] = NAME[v]
    miss = sorted(tgt - set(cnt))
    print(f'Ch{n}: {words} words · targets {len(tgt)-len(miss)}/{len(tgt)} · missing {miss} · ABOVE B1 {dict(bad)}')
    return {'words': words, 'hits': dict(cnt), 'bad': dict(bad), 'levels': {NAME[k]: lv[k] for k in O}}
if __name__ == '__main__':
    out = {}
    for f in sorted(glob.glob('D:/games/celpipvocab805/_source/v4/clear/ch/c*.py')):
        n = int(re.search(r'c(\d+)', f).group(1)); out[n] = run(n)
    json.dump(out, open('D:/games/celpipvocab805/_source/v4/clear/chk.json', 'w'))
