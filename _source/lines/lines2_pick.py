"""Tide / Clear story pictures v2: review sheets and applying the chosen candidates.

  python lines2_pick.py plates            # contact sheets of the new place plates (a | b)  -> image2/_cand/_sheets/plates_NN.jpg
  python lines2_pick.py sheets [t1,c1|all] # contact sheets of the candidates of every picture not yet picked
                                          # (lines2_picks.json), all rounds side by side -> image2/_cand/_sheets/story_NNN.jpg
  python lines2_pick.py apply picks.json  # copy the chosen candidate of each picture over image2/story_*.jpg,
                                          # move old Tide/Clear pictures that are no longer used to _to_delete/,
                                          # and update the picture lists (shots) in tide.html and clear.html
picks.json: {"story_t1_s1.jpg": "b", ...}; "-" means none is good enough (the picture is left out for now).
Run from the sd folder or anywhere: paths are found from this file's place (_source/lines).
"""
import json, os, re, shutil, sys, textwrap

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.normpath(os.path.join(HERE, '..', '..'))
IMG = os.path.join(ROOT, 'image2')
CAND = os.path.join(IMG, '_cand')
SHEETS = os.path.join(CAND, '_sheets')
PROMPTS = os.path.join(ROOT, 'sd', 'prompts_lines2.json')
PLATES = os.path.join(ROOT, 'sd', 'prompts_lines2_places.json')
SHOTS = os.path.join(HERE, 'line_shots2.json')


def font(size):
    from PIL import ImageFont
    for f in ('C:/Windows/Fonts/arial.ttf', '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'):
        if os.path.exists(f):
            return ImageFont.truetype(f, size)
    return ImageFont.load_default()


def sheet(rows, out, cols_label):
    """rows: [(title, text, [paths])]"""
    from PIL import Image, ImageDraw
    TW, TH, HEAD = (420, 240, 54) if max(len(r[2]) for r in rows) <= 3 else (300, 172, 50)
    ncol = max(len(r[2]) for r in rows)
    W, H = TW * ncol, (TH + HEAD) * len(rows)
    im = Image.new('RGB', (W, H), 'white'); d = ImageDraw.Draw(im)
    f1, f2 = font(17), font(13)
    for i, (title, text, paths) in enumerate(rows):
        y = i * (TH + HEAD)
        d.text((6, y + 3), title, fill='black', font=f1)
        d.text((6, y + 24), textwrap.shorten(text, 190), fill='#444', font=f2)
        for j, p in enumerate(paths):
            x = j * TW
            if p and os.path.exists(p):
                t = Image.open(p).convert('RGB'); t.thumbnail((TW - 6, TH - 4)); im.paste(t, (x + 3, y + HEAD))
            else:
                d.rectangle((x + 3, y + HEAD, x + TW - 3, y + HEAD + TH - 4), outline='#bbb')
            d.text((x + 8, y + HEAD + 4), os.path.basename(p)[-5] if p else cols_label[j], fill='yellow', font=f1, stroke_width=2, stroke_fill='black')
    os.makedirs(os.path.dirname(out), exist_ok=True)
    im.save(out, 'JPEG', quality=80)


def make_plates():
    P = json.load(open(PLATES, encoding='utf-8'))
    keys = []
    for it in P:
        k = it['note']
        if k not in keys: keys.append(k)
    rows = [(k, '', [os.path.join(IMG, 'places', f'{k}_{v}.jpg') for v in 'ab']) for k in keys]
    for n in range(0, len(rows), 8):
        sheet(rows[n:n + 8], os.path.join(SHEETS, f'plates_{n // 8 + 1:02d}.jpg'), ['a', 'b'])
    print('plate sheets in', SHEETS)


def all_items():
    I = json.load(open(PROMPTS, encoding='utf-8'))
    for r in (2, 3, 4, 5, 6, 7):
        f = os.path.join(ROOT, 'sd', f'prompts_lines2_r{r}.json')
        if os.path.exists(f): I += json.load(open(f, encoding='utf-8'))
    return I


def make_story(only=None):
    I = all_items()
    picked = {}
    pf = os.path.join(HERE, 'lines2_picks.json')
    if os.path.exists(pf): picked = json.load(open(pf, encoding='utf-8'))
    by = {}
    for it in I:
        by.setdefault(it['target'], []).append(it)
    targets = [t for t in by if picked.get(t) in (None, '-', '')]   # only pictures that still need a choice
    if only == 'all': targets, only = list(by), None
    if only:
        ch = set(only.split(','))
        targets = [t for t in targets if re.match(r'story_([tc]\d+)_', t).group(1) in ch]
    rows = []
    for t in targets:
        its = by[t]
        rows.append((t.replace('.jpg', ''), its[0].get('en', ''), [os.path.join(IMG, it['file']) for it in its]))
    for n in range(0, len(rows), 8):
        sheet(rows[n:n + 8], os.path.join(SHEETS, f'story_{n // 8 + 1:03d}.jpg'), [os.path.basename(p)[-5] for p in rows[n][2]] + [''] * 8)
    print(len(rows), 'pictures on', (len(rows) + 7) // 8, 'sheets in', SHEETS)


def apply(picks_file):
    picks = json.load(open(picks_file, encoding='utf-8'))
    I = all_items()
    targets = {it['target'] for it in I}
    n = 0
    for t, v in picks.items():
        if v in ('-', '', None): continue
        src = os.path.join(CAND, t.replace('.jpg', f'__{v}.jpg'))
        if not os.path.exists(src): print('missing', src); continue
        dst = os.path.join(IMG, t)
        if os.path.exists(dst) and not os.path.exists(os.path.join(ROOT, '_to_delete', 'old_line_pictures', t)):
            os.makedirs(os.path.join(ROOT, '_to_delete', 'old_line_pictures'), exist_ok=True)
            shutil.move(dst, os.path.join(ROOT, '_to_delete', 'old_line_pictures', t))
        shutil.copy2(src, dst); n += 1
    # old pictures of the two lines that the new lists no longer use
    for f in os.listdir(IMG):
        if re.match(r'story_[tc]\d+_s\d+\.jpg$', f) and f not in targets:
            os.makedirs(os.path.join(ROOT, '_to_delete', 'old_line_pictures'), exist_ok=True)
            shutil.move(os.path.join(IMG, f), os.path.join(ROOT, '_to_delete', 'old_line_pictures', f))
    # picture lists in the pages: only pictures that exist
    shots = json.load(open(SHOTS, encoding='utf-8'))
    for line in ('tide', 'clear'):
        p = os.path.join(ROOT, f'{line}.html')
        s = open(p, encoding='utf-8').read()
        a = s.index('const PASSAGES = ') + 17; b = s.index('\n    const STORAGE_KEY', a)
        P = json.loads(s[a:b].rstrip().rstrip(';'))
        for ch in P:
            ks = [k for k in shots.get(ch['id'], []) if os.path.exists(os.path.join(IMG, f"story_{ch['id']}_s{k}.jpg"))]
            ch['shots'] = ks; ch['shotImg'] = ks; ch['img'] = ch['id'] if ks else ''
        s = s[:a] + json.dumps(P, ensure_ascii=False) + ';' + s[b:]
        open(p, 'w', encoding='utf-8', newline='').write(s)
    print(n, 'pictures applied; pages updated. Run 18_compress_for_site.bat before committing.')


if __name__ == '__main__':
    cmd = sys.argv[1] if len(sys.argv) > 1 else ''
    if cmd == 'plates': make_plates()
    elif cmd == 'sheets': make_story(sys.argv[2] if len(sys.argv) > 2 else None)
    elif cmd == 'apply': apply(sys.argv[2])
    else: print(__doc__)
