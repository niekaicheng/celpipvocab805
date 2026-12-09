"""Apply the shot / set changes made in storyboard.html to the v3 story prompts.

Reads   sd/storyboard.json                (written by storyboard.html)
Starts  sd/prompts_v3_story_plate.auto.json (the automatic shot plan, never changed)
Writes  sd/prompts_v3_story_plate.json    (what batch_plate.py draws)
Only the pictures whose shot or set changed get a new prompt; batch_plate.py then redraws just those.
"""
import json, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
SB = os.path.join(HERE, "storyboard.json")
AUTO = os.path.join(HERE, "prompts_v3_story_plate.auto.json")
OUT = os.path.join(HERE, "prompts_v3_story_plate.json")
ORIG = os.path.join(HERE, "prompts_v3_story.json")
PLACES = os.path.join(HERE, "prompts_v3_places.json")

OBJ = [(r'\bdice\b', 'a pair of dark green stone dice glowing softly from within, in a weathered old hand'),
       (r'scarlet (dropper )?bottle|slim scarlet', 'a slim scarlet glass dropper bottle'),
       (r'grey(-blue)? (glass )?vials?|glowing (grey )?vials?|grey vial', 'small glowing grey-blue glass vials'),
       (r'iron box', 'a battered old iron box'), (r'\bmap\b', 'an old hand-drawn map with faint glowing tide lines'),
       (r'scanner', 'a flat grey survey scanner tablet glowing with thin blue lines'), (r'telescope', 'an old brass telescope'),
       (r'mudguard', 'a loose rattling bicycle mudguard and a bolt'), (r'\bbrick\b', 'a brick and shattered glass'),
       (r'invitation card', 'a thick scarlet invitation card'), (r'waterline', 'a perfectly level faint glowing blue waterline on old plaster'),
       (r'\blog\b|notebook', 'a small survey log notebook filled with tiny handwriting'), (r'drawings?|blueprints', 'old engineering drawings'),
       (r'glass sphere', 'a glass sphere with glowing liquid inside'), (r'\bcoin\b', 'an old coin stamped with a wave'),
       (r'envelope', 'an envelope'), (r'bottle', 'a glass bottle'), (r'letter', 'a handwritten letter')]
WT = "(modern day 2020s coastal city with glowing tidelight technology:1.1), "
NEG_SMALL = ", tiny figures, distant figures, small people, extreme wide shot, empty room"
SHOT = {
    'wide': ("(wide establishing shot, the whole setting visible, people small within the scene:1.25), ", 0.62, [0.88, 1.0]),
    'medium': ("(medium shot, characters large in the foreground, waist-up, filling most of the frame, expressive faces:1.3), ", 0.82, [0.5, 0.7]),
    'mwide': ("(medium-wide shot, a group of people in the setting, full figures:1.2), ", 0.78, [0.6, 0.8]),
    'close': ("(close-up shot, head and shoulders, the face filling the frame, emotional expression, shallow depth of field:1.3), ", 0.86, [0.35, 0.5]),
    'insert': (None, 0.9, [0.3, 0.45]),
}


def build(o, kind, place, char, plates):
    c = re.sub(r'\([^()]*:1\.[23]\)', '', o['prompt']).lower()
    c = re.sub(r'painterly concept art.*', '', c)
    body, neg = o['prompt'], o['negative']
    if kind == 'insert':
        obj = next((d for rx, d in OBJ if re.search(rx, c)), 'the key object of the scene')
        body = re.sub(r'\([^()]*(man|woman|boy|girl)[^()]*:1\.[23]\), ([^,(]*, )?', '', body)
        pre = f"(extreme close-up insert shot of {obj}, macro detail, only hands visible, shallow depth of field, softly blurred background:1.35), "
        neg += ", face, full body, wide shot, crowd"
    elif kind == 'keep':
        pre = SHOT['medium'][0] if char else ''
        if char:
            neg += NEG_SMALL
    else:
        pre = SHOT[kind][0]
        if kind in ('medium', 'close', 'mwide'):
            neg += NEG_SMALL
    body = body.replace(WT, WT + pre, 1) if WT in body else pre + body
    j = dict(o); j.update(place=place, char=char, shot=kind)
    j.pop('denoise', None); j.pop('zoom', None)
    if place:
        desc = re.search(r'glowing tidelight technology:1\.1\), (.*?), painterly', plates[place]['prompt']).group(1)
        bg = ', '.join(desc.split(', ')[:3])
        w = 0.6 if kind in ('insert', 'close') else 0.8
        body = body.replace(', painterly concept art', f', (background: {bg}:{w}), painterly concept art', 1)
        if kind == 'keep' and not char:
            j['denoise'], j['zoom'] = 0.6, [0.78, 1.0]
        else:
            sk = 'medium' if kind == 'keep' else kind
            j['denoise'], j['zoom'] = SHOT[sk][1], SHOT[sk][2]
    j['prompt'], j['negative'] = body, neg
    return j


def main():
    if not os.path.exists(SB):
        sys.exit("No sd\\storyboard.json yet - open storyboard.html, make changes and press Save.")
    sb = json.load(open(SB, encoding="utf-8"))
    auto = json.load(open(AUTO, encoding="utf-8"))
    orig = {x['file']: x for x in json.load(open(ORIG, encoding="utf-8"))}
    plates = {x['file'].split('/')[1].rsplit('_', 1)[0]: x for x in json.load(open(PLACES, encoding="utf-8"))}
    imgs = {}
    for f in orig:
        m = re.match(r'story_(.+)_s(\d+)\.jpg', f)
        imgs.setdefault(m.group(1), {})[m.group(2)] = f
    # storyboard keys are chapter ids; for every chapter the image prefix is the same as its id
    out, n = [], 0
    for it in auto:
        m = re.match(r'story_(.+)_s(\d+)\.jpg', it['file'])
        e = (sb.get(m.group(1)) or {}).get(m.group(2)) or {}
        if any(k in e for k in ('shot', 'place', 'add', 'neg', 'reroll')):
            kind = e.get('shot', it.get('shot', 'keep'))
            place = e['place'] if 'place' in e else it.get('place')
            if place and place not in plates:
                print("unknown set", place, "for", it['file']); place = it.get('place')
            j = build(orig[it['file']], kind, place, it.get('char', True), plates)
            if e.get('add'):
                j['prompt'] = j['prompt'].replace(WT, WT + f"({e['add']}:1.2), ", 1) if WT in j['prompt'] else f"({e['add']}:1.2), " + j['prompt']
            if e.get('neg'):
                j['negative'] += ", " + e['neg']
            if e.get('reroll'):
                j['reroll'] = int(e['reroll'])
                j['seed'] = (int(it['seed']) + 7919 * j['reroll']) % 2147483647 + 1
            out.append(j); n += 1
        else:
            out.append(it)
    json.dump(out, open(OUT, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(f"{n} picture(s) set by the storyboard; the rest keep the automatic plan.")


if __name__ == "__main__":
    main()
