# Part 3 word pictures (2026-12-15): _source/lines/words4.txt (word|scene) -> sd/prompts_lines3_vocab.json -> image2/vocab/x_<word>.jpg
# usage: python make_word_prompts3.py <project folder>
import json, os, sys, hashlib, re
ROOT = sys.argv[1] if len(sys.argv) > 1 else 'D:/games/celpipvocab805'
HERE = os.path.dirname(os.path.abspath(__file__))
STYLE = ('painterly concept art illustration, thick visible brushstrokes, hand-painted textures, warm and cool balanced palette, '
         'clear single focal subject, simple readable composition, graphic-novel storytelling')
NEG = ('text, letters, words, caption, speech bubble, watermark, logo, signature, photo, 3d render, lowres, blurry, '
       'deformed hands, extra fingers, distorted face, bad anatomy, nsfw, gore, blood, weapon')
def page_vocab(f):
    s = open(os.path.join(ROOT, f), encoding='utf-8').read()
    i = s.index('[', s.index('const PASSAGES')); P = json.JSONDecoder().raw_decode(s, i)[0]
    out = {}
    for p in P:
        for v in p.get('vocab', []):
            out.setdefault(v['word'].lower(), (p.get('title', p['id']), v.get('meaning', '')))
    return out
V = {}
for f in ('index.html', 'tide.html', 'clear.html'): V.update({k: v for k, v in page_vocab(f).items() if k not in V})
items = []
for ln in open(os.path.join(HERE, 'words4.txt'), encoding='utf-8'):
    ln = ln.strip()
    if not ln or ln.startswith('#'): continue
    w, scene = [x.strip() for x in ln.split('|', 1)]
    ch, mean = V.get(w.lower(), ('', ''))
    f = f"vocab/x_{w.replace(' ', '_')}.jpg"
    items.append({'file': f, 'chapter': ch, 'note': w, 'meaning': mean,
                  'prompt': f'(modern day 2020s everyday life:1.1), ({scene}:1.3), {STYLE}', 'negative': NEG,
                  'seed': int(hashlib.md5(f.encode()).hexdigest()[:8], 16) % 2000000000,
                  'width': 1152, 'height': 896, 'place': None, 'char': True, 'shot': 'word'})
json.dump(items, open(os.path.join(ROOT, 'sd', 'prompts_lines3_vocab.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(len(items), 'word pictures; missing chapter info:', [i['note'] for i in items if not i['chapter']])
