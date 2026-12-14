import re, random
def house(x, y, w=16, h=12, tall=False):
    hh = h * (1.6 if tall else 1)
    return (f'<g stroke="#1c1a17" stroke-width="1" fill="#f6efdc">'
            f'<rect x="{x-w/2}" y="{y-hh}" width="{w}" height="{hh}"/>'
            f'<path d="M{x-w/2-2} {y-hh} L{x} {y-hh-w*0.6} L{x+w/2+2} {y-hh} Z"/>'
            f'<rect x="{x-2}" y="{y-6}" width="4" height="6" fill="#1c1a17"/>'
            f'<rect x="{x-w/2+3}" y="{y-hh+3}" width="3" height="3" fill="#1c1a17" stroke="none"/></g>')
def church(x, y):
    return (f'<g stroke="#1c1a17" stroke-width="1.1" fill="#f6efdc">'
            f'<rect x="{x-14}" y="{y-16}" width="28" height="16"/>'
            f'<path d="M{x-16} {y-16} L{x-2} {y-28} L{x+16} {y-16} Z"/>'
            f'<rect x="{x+6}" y="{y-34}" width="8" height="18"/>'
            f'<path d="M{x+5} {y-34} L{x+10} {y-44} L{x+15} {y-34} Z"/>'
            f'<path d="M{x+10} {y-44} v-6 M{x+7.5} {y-47.5} h5" fill="none"/>'
            f'<path d="M{x-3} {y} v-8 a3 3 0 0 1 6 0 v8" fill="#1c1a17"/></g>')
def field(x, y, w, h, rot):
    return (f'<g transform="rotate({rot} {x+w/2} {y+h/2})"><rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#e3d49e" fill-opacity=".55" stroke="#1c1a17" stroke-width=".7"/>'
            + ''.join(f'<line x1="{x+3}" y1="{y+i}" x2="{x+w-3}" y2="{y+i}" stroke="#1c1a17" stroke-width=".35" stroke-opacity=".7"/>' for i in range(4, int(h), 4)) + '</g>')
def trees(cx, cy, rx, ry, n, seed, kind='t1'):
    r = random.Random(seed); out = []
    pts = []
    while len(pts) < n:
        x = r.uniform(-1, 1); y = r.uniform(-1, 1)
        if x*x + y*y <= 1: pts.append((cx + x*rx, cy + y*ry))
    for x, y in sorted(pts, key=lambda p: p[1]):
        out.append(f'<use href="#{kind if r.random() < .7 else ("t2" if kind == "t1" else "t1")}" x="{x:.0f}" y="{y:.0f}"/>')
    return ''.join(out)
def reeds(x0, x1, y0, y1, n, seed):
    r = random.Random(seed); out = []
    for _ in range(n):
        x = r.uniform(x0, x1); y = r.uniform(y0, y1)
        out.append(f'<path d="M{x:.1f} {y:.1f} l-2 -7 M{x:.1f} {y:.1f} l0 -9 M{x:.1f} {y:.1f} l2.5 -6.5" stroke="#4d5a32" stroke-width=".7" fill="none"/>')
    return ''.join(out)

def transform(svg):
    # 1) no glow over the hill, no fog over the town, no engine smoke
    for pat in [r'<ellipse cx="760" cy="770" rx="430" ry="85" fill="#7d93a8"[^>]*/>\n?',
                r'<ellipse cx="560" cy="700" rx="120" ry="60" fill="#7d93a8"[^>]*/>\n?',
                r'<ellipse cx="1240" cy="250"[^>]*fill="#f2cf6e"[^>]*/>\n?',
                r'<ellipse cx="1385" cy="85"[^>]*fill="#f2cf6e"[^>]*/>\n?',
                r'<ellipse cx="1480" cy="440"[^>]*fill="#c9826b"[^>]*/>\n?']:
        svg, n = re.subn(pat, '', svg, 1); assert n == 1, pat
    # marsh wash along the east shore
    marsh = ('<path d="M1185 812 Q1240 770 1320 768 Q1420 752 1500 735 Q1560 722 1600 705 L1600 740 Q1500 772 1400 790 Q1300 806 1185 812 Z" fill="#9aa86a" fill-opacity=".55"/>')
    svg = svg.replace('<ellipse cx="1480" cy="440"', '', 0)
    i = svg.index('<g class="wash"'); j = svg.index('</g>', i)
    svg = svg[:j] + marsh + svg[j:]
    # 2) paper patch over the towers and the engines (inserted right after the ink layer)
    patch = ('<g class="clear-patch">'
             '<g filter="url(#mwc)">'
             '<path d="M1128 170 Q1140 140 1200 150 Q1260 128 1300 150 Q1350 150 1385 175 Q1395 240 1378 300 Q1360 350 1290 352 Q1210 360 1150 345 Q1118 300 1122 240 Z" fill="#e6d8ae"/>'
             '<path d="M1405 365 Q1460 345 1540 360 Q1600 380 1604 430 L1604 610 Q1570 600 1545 560 Q1500 545 1450 540 Q1405 520 1398 470 Q1392 400 1405 365 Z" fill="#e6d7ae"/>'
             '</g>'
             # the old road to the castle, now through fields
             + ''.join(f'<path d="M1176 452 Q1200 380 1230 320 Q1265 250 1310 190 Q1340 150 1368 132" {a}/>' for a in [
                 'transform="translate(1.6 2.4)" fill="none" stroke="#1c1a17" stroke-width="7.2" stroke-linecap="round"',
                 'fill="none" stroke="#1c1a17" stroke-width="6" stroke-linecap="round"',
                 'fill="none" stroke="#f6efdc" stroke-width="3.8" stroke-linecap="round"',
                 'fill="none" stroke="#1c1a17" stroke-width=".4" stroke-dasharray="1 5" stroke-opacity=".6"'])
             + field(1150, 190, 60, 36, -12) + field(1300, 230, 56, 40, 8) + field(1160, 270, 50, 34, 4)
             + field(1440, 470, 60, 34, -6) + field(1515, 500, 52, 30, 10)
             + trees(1330, 300, 40, 26, 14, 3) + trees(1215, 170, 30, 14, 8, 5, 't2')
             + trees(1560, 400, 30, 30, 12, 8, 't2') + trees(1430, 380, 20, 14, 6, 9)
             + house(1208, 300, 12, 12, tall=True) + house(1188, 304, 14, 10)
             + church(1500, 458)
             + reeds(1200, 1590, 740, 800, 140, 11)
             + '</g>')
    k = svg.index('<g pointer-events="none">')
    svg = svg[:k] + patch + svg[k:]
    return svg
