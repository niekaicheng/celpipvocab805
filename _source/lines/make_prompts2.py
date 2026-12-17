# Tide Harbour / Clear Harbour story pictures, version 2 (2026-12-14).
# Reads shots_tide2.txt and shots_clear2.txt (chapter|sentence|shot|place|characters|scene) and the pages' sentences,
# and writes for ComfyUI (run with batch_plate.py):
#   sd/prompts_lines2_places.json  new place plates (2 versions each)  -> image2/places/<key>_a.jpg / _b.jpg
#   sd/prompts_lines2.json         story pictures, N candidates each   -> image2/_cand/story_<id>_s<k>__a.jpg ...
#   _source/lines/line_shots2.json chapter -> sentence numbers that have a picture (for the pages)
# usage: python make_prompts2.py <project folder> [candidates per picture, default 3]
import json, re, os, sys, hashlib

ROOT = sys.argv[1] if len(sys.argv) > 1 else 'D:/games/celpipvocab805'
NCAND = int(sys.argv[2]) if len(sys.argv) > 2 else 3
ROUND = int(sys.argv[3]) if len(sys.argv) > 3 else 1
# round 2 (2026-12-14): the first run let the place plates decide too much (wide shots showed the plate, not the sentence)
# and some new plates came out wrong. Now plates are used only for wide / medium-wide shots and only where the plate
# is right; every other picture is drawn from the text alone, with the place described in words.
PLATE_BAD = {'t_cathedral', 't_well', 't_tunnel', 't_reservoir', 't_valve', 't_chapel_ext', 't_maya_flat',
             'c_attic', 'c_marsh', 'c_seawall', 'c_cho_ext', 'c_hall', 'c_football', 'c_tom', 'c_boathouse', 'c_sea', 'c_beach',
             'villa_attic', 'hollis_study', 'dream_river', 't_lodge_ext', 'c_harbour', 't_sea', 't_fort', 't_island', 't_north_harbour', 't_arctic', 't_rink'}
NOCITY = {'t_sea', 't_fort', 't_island', 't_north_harbour', 't_arctic'}   # far from the city: no towers or fog in the picture
LETTERS = {1: 'abcdefgh', 2: 'defghijk', 3: 'ghijklmn', 5: 'jklmnopq', 6: 'mnopqrst', 7: 'uvwxyz'}.get(ROUND, 'ghijklmn')
HERE = os.path.dirname(os.path.abspath(__file__))

# ---------- characters: the same wording as the Story Bible portraits (image2/chars), so faces stay the same ----------
C = {
 'N': '(young East Asian man, 27 years old, slim, short black hair, black rectangular glasses:1.3), navy waterproof jacket over a grey sweater',
 'E': '(sturdy Canadian woman around 70, short silver hair, sun-weathered face, laugh lines:1.3), faded denim shirt under a cream cardigan',
 'M': '(tall upright man around 75, close-cropped white hair, neatly trimmed white beard:1.3), navy wool peacoat',
 'm': '(tall strong man around 47, short dark hair going grey at the temples, short dark beard:1.3), yellow oilskin fishing jacket',
 'H': '(small frail bald man around 80 with a white fringe of hair, round wire glasses:1.3), tweed waistcoat',
 'T': '(broad-shouldered man around 50, reddish-brown beard, flat cap:1.3), rolled-up sleeves, cook\'s apron',
 'L': '(Latina woman around 42, dark wavy hair tied back, sharp tired eyes:1.3), charcoal blazer over a black turtleneck',
 'O': '(thin young man around 27, messy light brown hair, tired kind eyes:1.3), grey hoodie',
 'W': '(Black Canadian woman around 44, curly hair with grey streaks pulled back, reading glasses pushed up:1.3), worn tan trench coat',
 'C': '(small Korean-Canadian woman around 55, silver-streaked black bob:1.3), long grey coat over a grey cardigan',
 'P': '(Indian-Canadian woman around 41, long black braid, a pencil behind each ear:1.3), white lab coat over a mustard sweater',
 'Y': '(athletic woman around 29, dark hair with a short undercut, strong arms:1.3), dark green zip jacket, sitting in a sports wheelchair',
 'R': '(small quick woman around 37, light brown skin, dark hair in a bun:1.3), white doctor\'s coat over blue scrubs, running shoes',
 'K': '(handsome man around 38, sunburnt tan, dark wavy hair, charming smile:1.3), expensive navy suit',
 'J': '(tall man around 50, silver at the temples, warm politician smile:1.3), grey suit, flag pin on the lapel',
 'j': '(smooth man around 50, slicked-back dark hair, wide confident smile:1.3), expensive camel overcoat',
 'D': '(old farmer nearly 80, tall and bony, wild white hair, big brown hands, weathered face:1.3), checked flannel shirt and a worn cap',
 'U': '(Filipino-Canadian woman around 45, black hair in a ponytail, bright smile:1.3), work apron with soil on it',
 'A': '(young Nigerian-Canadian man around 30, short black hair, clean-shaven, earnest face:1.3), navy suit',
 'B': '(quiet Black Canadian woman around 65, short grey natural hair, reading glasses:1.3), soft green cardigan',
 'V': '(smooth man around 55, neat grey hair, warm radio smile:1.3), open-collar shirt and blazer',
 'S': '(lean weathered man around 65, long grey hair tied back, deep-set eyes:1.3), long dark wool coat',
 'F': '(weathered fisherman around 45, short dark beard, pale tired face:1.3), oilskin jacket and knitted cap',
 'I': '(thin young man around 19, shaved head, scared angry eyes:1.3), black bomber jacket',
 'G': '(very thin elegant old man around 70, white hair combed back, sharp eyes:1.3), beautiful dark three-piece suit',
 'Q': '(thin grey-faced man around 60, thinning grey hair, nervous eyes:1.3), plain grey raincoat',
 'X': '(heavy-set Black Canadian man around 60, grey beard, deep voice:1.3), brown suit',
 'Z': '(tired man around 65, grey hair, heavy glasses:1.3), old wool vest over a shirt',
 # Part 3 (2026-12-15)
 'b': '(confident woman around 45, sleek blonde bob, bright professional smile:1.3), white blazer',
 'h': '(small woman around 50, short grey-brown hair, windburnt cheeks:1.3), green field jacket, muddy rubber boots, a big canvas bag',
 't': '(Filipino-Canadian man around 25, short black hair, gentle smile:1.3), dark work jacket',
 'f': '(tall grey-haired man around 65, neat grey moustache:1.3), work shirt with rolled-up sleeves, carpenter\'s pencil behind his ear',
 'l': '(Black Canadian girl around 13, hair in two puffs, bright grin:1.3), sparkly blue figure-skating costume, white skates',
 'n': '(girl around 12, long brown hair, freckles:1.3), school hoodie',
 'o': '(sharp woman lawyer around 50, short black hair, red lipstick:1.3), black tailored suit',
 'u': '(stern woman judge around 60, very short grey hair, glasses:1.3), black judge\'s robe',
 's': '(polished man around 40, perfect haircut, practised smile:1.3), slim dark suit, no tie',
}
# ---------- places: Tidelight plates the Tide line shares (image2/places) + new plates ----------
OLD_BG = json.load(open(os.path.join(HERE, 'place_bg.json'), encoding='utf-8'))
NEW = {   # key: (line, description)
 # Clear Harbour: a small sunny fishing town, no towers, no fog
 'c_town': ('clear', 'the small main street of a quiet Canadian seaside fishing town, painted wooden shops, a bus stop, fishing boats in a little harbour, an old stone castle on a green hill above, a small white wooden church on a hill road, very clear blue sky'),
 'c_farm_ext': ('clear', 'a small old white farmhouse with a porch and front steps at the edge of a wide green salt marsh that stretches to the sea, a vegetable garden, a farm truck, clear evening sky'),
 'c_kitchen': ('clear', 'interior of a warm cluttered farmhouse kitchen, a worn wooden table, a wood stove, a radio on a shelf, plates and cups, a cat on a chair, a window over the marsh, an odd bright painted portrait of a young sailor on the wall'),
 'c_attic': ('clear', 'interior of a small cosy attic room under a sloping roof, a soft bed with a warm quilt, a small table with a lamp, a window looking over a marsh and a bay'),
 'c_bay_night': ('clear', 'a calm bay at night glowing softly from under the water in blue, green and silver, a small fishing town and an old castle on a dark hill, a clear starry sky'),
 'c_bay_day': ('clear', 'a calm clear bay on a bright morning, a wide salt marsh along the shore, an old low wooden sea wall, a small farmhouse, gulls'),
 'c_bay_storm': ('clear', 'a huge winter storm over a small seaside town at night, black clouds, white waves on the bay, rain blowing sideways'),
 'c_marsh': ('clear', 'a wide green salt marsh with tall grasses and winding tidal channels, a narrow wooden boardwalk through it, clear sky, an old castle on the hill in the distance'),
 'c_seawall': ('clear', 'an old low wooden sea wall of weathered posts and planks along a shore, a wide salt marsh behind it, the sea in front'),
 'c_office': ('clear', 'interior of a small plain harbour office in an old wooden building, two desks, maps of the coast pinned on the wall, a window onto fishing boats'),
 'c_cho': ('clear', 'interior of a narrow old kitchen in a stone house, books on every wall from floor to ceiling, a small table with a teapot, a window toward the bay'),
 'c_cho_ext': ('clear', 'a narrow old stone house with a small garden on a hill road just below an old castle, a warm light in the window, winter evening'),
 'c_harbour': ('clear', 'a small fishing harbour quay with wooden boats, nets, lobster traps and fish boxes, a few old wooden sheds'),
 'c_hall': ('clear', 'interior of an old wooden school hall with a small stage, rows of folding chairs, tall windows, a long table at the front'),
 'c_shop': ('clear', 'interior of a small old general shop in a fishing town, a wooden counter, shelves of tins, a fridge of fish'),
 'c_maya': ('clear', 'interior of a small bright room in a ground-floor flat by the sea, a big window onto the water, plants, books, a wide doorway'),
 'c_football': ('clear', 'a rough grass football field by the sea in a small town, old goal posts, a wooden fence with people leaning on it, summer evening'),
 'c_beach': ('clear', 'a small sandy beach by a fishing town at summer evening, long tables, bunting, a fire, the bay beginning to glow'),
 'c_sea': ('clear', 'open calm sea far from land on a summer evening, a small old fishing boat, wide sky'),
 'c_council': ('clear', 'interior of a small old town office meeting room, a long table, wooden chairs, a flag, a counter and a notice board'),
 'c_church': ('clear', 'a small white wooden church on a green hill above a fishing town, a short bell tower, old gravestones'),
 'c_tom': ('clear', 'interior of a small harbourside cook-shop kitchen, big pots on an old stove, a tiled floor, a door onto the quay'),
 'c_library': ('clear', 'interior of a small old town library, wooden shelves, a desk, glass display cases, warm lamps'),
 'c_boathouse': ('clear', 'an old stone and wood boat house on a fishing quay turned into a workshop, long tables, ice boxes, big sheets of paper on the walls, a small stone smoke house beside it'),
 'c_fair': ('clear', 'a busy county fair in a small country town in summer, animal pens, white tents, food stalls, flags and bunting'),
 'c_hillfarm': ('clear', 'a small vegetable farm in green rolling hills, rows of bright crops, a farmhouse with a big window, a gate'),
 'c_shore_road': ('clear', 'a quiet shore road of small old wooden houses facing the sea, some empty with closed shutters, fences, a marsh nearby'),
 # Tide Harbour: the Tidelight city, half-built towers, harbour fog
 't_cathedral': ('tide', 'interior of an old stone cathedral by a harbour, rows of wooden benches, tall red and blue stained glass windows, many candles, stone columns'),
 't_maya_flat': ('tide', 'interior of a small worn ground-floor flat on a poor harbour street, a kitchen table, a window onto a foggy street, family photos, a wide doorway for a wheelchair'),
 't_well': ('tide', 'the end of a poor harbour street where an old stone pump well goes down beside a wooden pier, dark water, fog, a strange faint glint in the air'),
 't_seal_rocks': ('tide', 'dark rocks at the foot of an old white harbour lighthouse, grey sea, fog, a few grey seals'),
 't_tunnel': ('tide', 'an old stone-lined canal tunnel deep underground, wet walls, a junction of three tunnels, a new grey steel valve with a wheel, lamp light'),
 't_reservoir': ('tide', 'an old city reservoir with a high concrete wall behind a large engine house on a hill at night, half-built towers in the distance, fog below'),
 't_valve': ('tide', 'interior of a small concrete valve house on a reservoir wall, a steel hatch in the floor, a metal rail, pipes, one bare lamp'),
 't_radio': ('tide', 'interior of a small radio studio, a big microphone, headphones, a mixing desk, an ON AIR light, a window onto the city at night'),
 't_chapel': ('tide', 'interior of an old small stone chapel lit by many candles, wooden pews, a plain altar, dim and warm'),
 't_chapel_ext': ('tide', 'an old small stone chapel on a hill above a foggy harbour city, lights in its windows, dusk'),
 't_lodge': ('tide', 'interior of a grand old hotel lounge in a hill lodge, a big stone fireplace with a fire, a long dark oak table, leather chairs, windows onto snowy pines'),
 't_lodge_ext': ('tide', 'a grand old wooden lodge hotel at the very top of a winding hill road where a city ends and a snowy pine forest begins, a shuttle bus'),
 't_pub': ('tide', 'interior of an old harbour pub by a pier, dark wood, a long bar, lamps, ship pictures on the walls, a fire'),
 't_hearing': ('tide', 'interior of a hearing room on a hill with wooden walls and a very large wall clock, a judge\'s bench, long tables, public seats'),
 't_sea': ('tide', 'open grey sea far from land, big waves, no city or buildings in sight'),
 't_fort': ('tide', 'an old stone fort on a grassy point above the open sea, sheep, a small cottage, no city in sight'),
 't_island': ('tide', 'a small rocky island with three small houses and a calm sheltered bay, evening, no city in sight'),
 't_north_harbour': ('tide', 'a small northern fishing harbour town with wooden houses and a huge white research ship at the quay'),
 't_arctic': ('tide', 'endless white Arctic sea ice under a pale sky, no land and no buildings'),
 't_rink': ('tide', 'interior of a small new indoor ice rink, white ice, low boards, rows of seats with people'),
 't_basement': ('tide', 'interior of a library basement room with low ceilings, old pipes along the ceiling, shelves of old books, a little damp on the walls, a few chairs, lamplight'),
}
BG = {k: v for k, v in OLD_BG.items()}
BG.update({k: v[1] for k, v in NEW.items()})

SHOT = {
 'wide': ('(wide establishing shot, the whole setting visible, people small within the scene:1.25)', [0.88, 1.0], 0.66),
 'mwide': ('(medium-wide shot, a group of people in the setting, full figures:1.2)', [0.6, 0.8], 0.8),
 'medium': ('(medium shot, characters large in the foreground, waist-up, filling most of the frame, expressive faces:1.3)', [0.5, 0.7], 0.84),
 'keep': ('(medium shot, characters large in the foreground, waist-up, filling most of the frame, expressive faces:1.3)', [0.5, 0.7], 0.84),
 'close': ('(close-up shot, head and shoulders, the face filling the frame, emotional expression, shallow depth of field:1.3)', [0.35, 0.5], 0.88),
 'insert': ('(extreme close-up insert shot, macro detail, only objects visible, no hands, no people, shallow depth of field, softly blurred background:1.35)', [0.3, 0.45], 0.9),
}
STYLE = ('painterly concept art illustration, thick visible brushstrokes, hand-painted textures, '
         '(beautifully detailed faces, refined facial features, clear expressive eyes, well-drawn hands:1.2), '
         'cinematic composition, dramatic rim lighting, {pal}, rich atmosphere, graphic-novel storytelling')
WORLD = {'tide': '(modern day 2020s coastal city with half-built towers wrapped in plastic and grey harbour fog:1.1), contemporary clothing',
         'clear': '(small quiet Canadian seaside fishing town in the 2020s, clear sky, no tall buildings:1.1), contemporary clothing'}
PAL = {'tide': '(cool slate and teal palette with warm amber lamplight and glowing blue-white accents:1.2)',
       'clear': '(soft bright sea-blue and warm sunlight palette:1.2)'}
NEG = ('text, letters, words, caption, watermark, logo, signature, photo, photorealistic, 3d render, lowres, blurry, cartoon, anime, '
       'flat colours, comic, chibi, thick outlines, ugly, deformed face, asymmetrical eyes, crossed eyes, deformed hands, extra fingers, '
       'bad anatomy, cropped head, nsfw, twins, duplicate person, clone, identical faces')
NEG_INSERT = NEG + ', face, full body, wide shot, crowd'
NEG_CLEAR = ', skyscrapers, glass towers, construction cranes, fog, smog'
NEG_PLATE = 'people, person, man, woman, child, crowd, figure, text, letters, words, signage text, watermark, logo, signature, photo, 3d render, lowres, blurry, deformed, nsfw'

def seed_of(s): return int(hashlib.md5(s.encode()).hexdigest()[:8], 16) % 2000000000

# ---------- sentences from the built pages ----------
def page_sents(line):
    s = open(os.path.join(ROOT, f'{line}.html'), encoding='utf-8').read()
    a = s.index('const PASSAGES = ') + 17; b = s.index('\n    const STORAGE_KEY', a)
    out = {}
    for p in json.loads(s[a:b].rstrip().rstrip(';')):
        en = [x.strip() for para in p['paragraphs'] for x in para.split('\u2063')]
        zh = [z for zs in p['zhs'] for z in zs]
        out[p['id']] = (p['title_zh'], en, zh)
    return out

# ---------- plates ----------
plates = []
for k, (line, d) in NEW.items():
    for v in 'ab':
        plates.append({'file': f'places/{k}_{v}.jpg', 'chapter': 'place plate', 'note': k,
                       'prompt': f'{WORLD[line].split(", contemporary")[0]}, {d}, ' + STYLE.format(pal=PAL[line]).replace('(beautifully detailed faces, refined facial features, clear expressive eyes, well-drawn hands:1.2), ', '') + ', establishing shot, empty scene',
                       'negative': NEG_PLATE + (NEG_CLEAR if line == 'clear' else ''), 'seed': seed_of(f'{k}_{v}_2'), 'place': None, 'char': False})

# ---------- story pictures ----------
items, shots = [], {}
PICKED = set()
_pf = os.path.join(HERE, 'lines2_picks.json')
if ROUND > 1 and os.path.exists(_pf):
    PICKED = {t for t, v in json.load(open(_pf, encoding='utf-8')).items() if v not in ('-', '', None)}
for line in ('tide', 'clear'):
    S = page_sents(line)
    for ln in open(os.path.join(HERE, f'shots_{line}2.txt'), encoding='utf-8'):
        ln = ln.rstrip('\n')
        if not ln or ln.startswith('#'): continue
        cid, k, shot, place, chars, scene = [x.strip() for x in ln.split('|', 5)]
        k = int(k); tz, en, zh = S[cid]
        assert 1 <= k <= len(en), (cid, k)
        if place and place not in BG: raise SystemExit(f'unknown place {place} in {cid}|{k}')
        cs = [c for c in chars.split(',') if c]
        vision = scene.startswith('a vision') or scene.startswith('in a dream') or place == 'dream_river'
        past = '1998' in scene or scene.startswith('a memory') or scene.startswith('an old photograph')
        pre, zoom, den = SHOT[shot]
        use_plate = bool(place) and (ROUND == 1 or (shot in ('wide', 'mwide') and place not in PLATE_BAD))
        if ROUND > 1 and use_plate: den = {'wide': 0.76, 'mwide': 0.84}[shot]
        if ROUND >= 3 and use_plate and BG.get(place, '').startswith('interior'): use_plate = False   # rooms: from the text
        parts = []
        interior = bool(place) and BG.get(place, '').startswith('interior')
        if ROUND >= 3 and 'N' in cs and len(cs) > 1 and 'young man' not in scene:
            cs = [c for c in cs if c != 'N']           # the narrator only when the scene is about him: he took over other people's pictures
        if place == 'dream_river' or scene.startswith('in a dream'): parts.append('(dreamlike, soft surreal glow, slightly blurred edges:1.2)')
        elif vision: parts.append('(dreamlike vision, glowing edges, soft surreal light:1.2)')
        if past: parts.append('(memory of the 1990s, nostalgic slightly faded colours:1.1)')
        if ROUND >= 3:
            # what happens comes first and weighs most; an indoor scene says so and gets no city
            if interior: parts.append(f'(indoors, {BG[place]}:1.3)')
            parts.append(('(wide view of the whole room, people small within it:1.2)' if interior and shot == 'wide' else pre))
            parts.append(f'({scene}:1.35)')
            if len(cs) > 1: parts.append(f'(exactly {len(cs)} people:1.2)')
            elif len(cs) == 1 and shot in ('medium', 'keep', 'close'): parts.append('(a single person:1.2)')
            parts += [C[c] for c in cs]
            if shot != 'insert' and not interior: parts.append('contemporary clothing' if (vision or place in NOCITY) else WORLD[line])
            elif shot != 'insert': parts.append('contemporary clothing')
            if place and not interior: parts.append(f'(background: {BG[place]}:{0.6 if shot in ("close", "insert") else 0.8})')
        else:
            if shot == 'insert' and ROUND > 1: pass                    # objects only: no city in the frame
            else: parts.append('contemporary clothing' if vision else WORLD[line])
            parts.append(pre)
            if len(cs) > 1: parts.append(f'(exactly {len(cs)} people:1.2)')
            elif len(cs) == 1 and shot in ('medium', 'keep', 'close'): parts.append('(a single person:1.2)')
            parts += [C[c] for c in cs] + [scene]
            if place: parts.append(f'(background: {BG[place]}:{0.6 if shot in ("close", "insert") else 0.8})')
        parts.append(STYLE.format(pal=PAL[line]))
        neg = (NEG_INSERT if shot == 'insert' else NEG) + (NEG_CLEAR if line == 'clear' and not vision else '')
        if ROUND > 1:
            neg += ', anime, cel shading, vector art, flat illustration, manga'
            if ROUND >= 3 and interior: neg += ', outdoors, street, harbour, boats, skyline, exterior of a building'
            if shot == 'insert': neg += ', city, skyline, buildings, miniature city, diorama, landscape'
        target = f'story_{cid}_s{k}.jpg'
        shots.setdefault(cid, []).append(k)
        if ROUND > 1 and target in PICKED: continue
        for v in LETTERS[:NCAND]:
            it = {'file': f'_cand/story_{cid}_s{k}__{v}.jpg', 'target': target, 'chapter': tz, 'note': re.sub(r'【([^|】]+)\|[^】]+】', r'\1', zh[k - 1]) if k - 1 < len(zh) else '',
                  'en': en[k - 1], 'scene': scene, 'prompt': ', '.join(parts), 'negative': neg, 'seed': seed_of(target + v),
                  'place': (place or None) if use_plate else None, 'char': bool(cs), 'shot': shot}
            if use_plate: it.update({'denoise': den, 'zoom': zoom})
            items.append(it)
for cid in shots: shots[cid] = sorted(set(shots[cid]))
os.makedirs(os.path.join(ROOT, 'sd'), exist_ok=True)
if ROUND == 1:
    json.dump(plates, open(os.path.join(ROOT, 'sd', 'prompts_lines2_places.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    json.dump(items, open(os.path.join(ROOT, 'sd', 'prompts_lines2.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
else:
    if ROUND >= 4 and len(sys.argv) > 4:   # only these chapters, e.g. c15,c16,t29
        keep = set(sys.argv[4].split(','))
        items = [i for i in items if re.match(r'story_([tc]\d+)_', i['target']).group(1) in keep]
    json.dump(items, open(os.path.join(ROOT, 'sd', f'prompts_lines2_r{ROUND}.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print(len(PICKED), 'pictures already picked are not drawn again')
if ROUND == 1: json.dump([i for i in items if re.match(r'_cand/story_(t1|c1)_', i['file'])], open(os.path.join(ROOT, 'sd', 'prompts_lines2_pilot.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
json.dump(shots, open(os.path.join(HERE, 'line_shots2.json'), 'w', encoding='utf-8'))
print(len(items) // NCAND, 'pictures x', NCAND, 'candidates =', len(items))
