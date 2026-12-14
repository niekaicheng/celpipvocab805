import json, re, os, sys, hashlib, importlib
H = os.path.expanduser('~'); ROOT = f'{H}/mnt/celpipvocab805'
BG = json.load(open(f'{H}/work/build/place_bg.json'))
CH = json.load(open(f'{ROOT}/sd/prompts_v3_chars.json'))
desc = {}
for i in CH[::2]:
    m = re.search(r'waist-up.*?:1\.3\), (\(.*?:1\.3\), [^,]+(?:, [^,(]+)?)', i['prompt'])
    desc[i['note']] = m.group(1) if m else ''
C = {
 'N': desc['我'], 'E': desc['Eleanor'], 'M': desc['Martin Brooks'], 'H': desc['Walter Hollis'], 'T': desc['Tom Reilly'],
 'L': desc['Elena Ruiz'], 'O': desc['Leo Marsh'], 'W': desc['Nora Webb'], 'C': desc['Prof. Cho'], 'P': desc['Dr. Patel'],
 'Y': desc['Maya'], 'R': '(small quick woman around 37, light brown skin, dark hair in a bun:1.3), white doctor\'s coat over blue scrubs, running shoes, stethoscope',
 'K': desc['Marco Ruiz'], 'J': desc['Julian Hale'],
 'A': '(young Nigerian-Canadian man around 30, short black hair, clean-shaven, earnest face:1.3), navy suit, folder of papers',
 'B': '(quiet Black Canadian woman around 65, short grey natural hair, reading glasses:1.3), soft green cardigan',
 'V': '(smooth man around 55, neat grey hair, warm radio smile:1.3), open-collar shirt and blazer',
 'S': '(lean weathered man around 65, long grey hair tied back, deep-set eyes:1.3), long dark wool coat',
 'F': '(weathered fisherman around 45, short dark beard, pale tired face:1.3), oilskin jacket and knitted cap',
 'I': '(thin young man around 19, shaved head, scared angry eyes:1.3), black bomber jacket',
 'G': '(very thin elegant old man around 70, white hair combed back, sharp eyes:1.3), beautiful dark three-piece suit',
 'Q': '(thin grey-faced man around 60, thinning grey hair, nervous eyes:1.3), plain grey raincoat',
 'X': '(heavy-set Black Canadian man around 60, grey beard, deep voice:1.3), brown suit',
 'Z': '(tired man around 65, grey hair, heavy glasses:1.3), old wool vest over a shirt',
 'D': '(old farmer around 75, tall and bony, weathered face, white stubble:1.3), checked flannel shirt and a worn cap',
 'U': '(Filipino-Canadian woman around 45, black hair in a ponytail, bright smile:1.3), work apron with soil on it',
}
CLEAR_OVR = {
 'M': '(tall upright man around 75, close-cropped white hair, neatly trimmed white beard:1.3), old fisherman\'s sweater and a sailor\'s cap',
 'Y': '(woman around 29, dark hair with a short undercut, calm eyes:1.3), knitted sweater, sitting in an everyday wheelchair',
 'O': '(thin young man around 27, messy light brown hair, kind eyes:1.3), rain jacket and rubber boots, a teacher',
 'C': '(small Korean-Canadian woman around 60, silver-streaked black bob:1.3), grey cardigan, holding a teacup',
 'E': '(sturdy Canadian woman around 70, short silver hair, sun-weathered face, laugh lines:1.3), faded denim shirt under a cream cardigan',
}
SHOT = {
 'wide': ('(wide establishing shot, the whole setting visible, people small within the scene:1.25)', [0.88, 1.0], 0.62),
 'mwide': ('(medium-wide shot, a group of people in the setting, full figures:1.2)', [0.6, 0.8], 0.78),
 'medium': ('(medium shot, characters large in the foreground, waist-up, filling most of the frame, expressive faces:1.3)', [0.5, 0.7], 0.82),
 'keep': ('(medium shot, characters large in the foreground, waist-up, filling most of the frame, expressive faces:1.3)', [0.5, 0.7], 0.82),
 'close': ('(close-up shot, head and shoulders, the face filling the frame, emotional expression, shallow depth of field:1.3)', [0.35, 0.5], 0.86),
 'insert': ('(extreme close-up insert shot, macro detail, only objects or hands visible, shallow depth of field, softly blurred background:1.35)', [0.3, 0.45], 0.9),
}
STYLE = 'painterly concept art illustration, hand-painted textures, soft refined brushwork, (beautifully detailed faces, refined facial features, clear expressive eyes, elegant character design, well-drawn hands:1.25), cinematic composition, dramatic rim lighting, {pal}, rich atmosphere, graphic-novel storytelling'
WORLD = {'tide': '(modern day 2020s coastal city with half-built towers and grey harbour fog:1.1), contemporary clothing',
         'clear': '(small quiet Canadian seaside fishing town in the 2020s, clear sky, no tall buildings, no fog:1.1), contemporary clothing'}
PAL = {'tide': '(warm amber and teal palette with glowing blue-white accents:1.2)', 'clear': '(soft bright sea-blue and warm sunlight palette, the bay glowing gently:1.2)'}
NEG = 'text, letters, words, caption, watermark, logo, signature, photo, photorealistic, 3d render, lowres, blurry, cartoon, flat colours, comic, chibi, thick outlines, ugly, deformed face, asymmetrical eyes, crossed eyes, deformed hands, extra fingers, bad anatomy, cropped head, nsfw, twins, duplicate person, clone, identical faces'
NEG_INSERT = NEG + ', face, full body, wide shot, crowd'
NEG_CLEAR = ', skyscrapers, glass towers, fog, smog'

def load_sents(line, n):
    sys.path.insert(0, f'{H}/work/src/{line}/ch'); sys.modules.pop(f'c{n:02d}', None)
    m = importlib.import_module(f'c{n:02d}'); sys.path.pop(0)
    return [s for s in m.S if s != '##'], m.T

SHOTS = {}
items = []
for line in ('tide', 'clear'):
    for ln in open(f'{H}/work/sd/shots_{line}.txt', encoding='utf-8'):
        ln = ln.rstrip('\n')
        if not ln or ln.startswith('#'): continue
        cid, k, shot, place, chars, scene = [x.strip() for x in ln.split('|', 5)]
        k = int(k); n = int(cid[1:])
        sents, T = load_sents(line, n)
        assert 1 <= k <= len(sents), (cid, k, len(sents))
        lst = SHOTS.setdefault(cid, [])
        if not lst: k = 1                                  # every chapter's first picture starts at sentence 1
        assert k not in [x[0] for x in lst], (cid, k)
        lst.append((k, shot, place or None, chars, scene, line))
for cid, lst in SHOTS.items():
    lst.sort()
    line = lst[0][5]; n = int(cid[1:]); sents, T = load_sents(line, n)
    for k, shot, place, chars, scene, _ in lst:
        if place and place not in BG: print('no plate background for', place, '-> text only', cid, k); place = None
        cs = [c for c in chars.split(',') if c]
        dd = [(CLEAR_OVR.get(c) if line == 'clear' and c in CLEAR_OVR else C[c]) for c in cs]
        pre, zoom, den = SHOT[shot]
        parts = [WORLD[line], pre]
        if len(cs) > 1: parts.append(f'(exactly {len(cs)} people:1.2)')
        elif len(cs) == 1 and shot in ('medium', 'keep', 'close'): parts.append('(a single person:1.2)')
        parts += dd + [scene]
        if place: parts.append(f'(background: {BG[place]}:{0.6 if shot in ("close", "insert") else 0.8})')
        parts.append(STYLE.format(pal=PAL[line]))
        neg = (NEG_INSERT if shot == 'insert' else NEG) + (NEG_CLEAR if line == 'clear' else '')
        f = f'story_{cid}_s{k}.jpg'
        seed = int(hashlib.md5(f.encode()).hexdigest()[:8], 16) % 2000000000
        it = {'file': f, 'chapter': T[1], 'note': re.sub(r'【([^|】]+)\|[^】]+】', r'\1', sents[k - 1][1]), 'scene': scene,
              'prompt': ', '.join(parts), 'negative': neg, 'seed': seed, 'place': place, 'char': bool(cs), 'shot': shot}
        if place: it.update({'denoise': den, 'zoom': zoom})
        items.append(it)
json.dump(items, open(f'{H}/work/sd/prompts_lines.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
json.dump({cid: [x[0] for x in lst] for cid, lst in SHOTS.items()}, open(f'{H}/work/sd/line_shots.json', 'w'))
print(len(items), 'pictures;', sum(1 for i in items if i['place']), 'on plates')
print(json.dumps(items[30], ensure_ascii=False, indent=1)[:1600])
