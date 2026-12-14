# Map data for the Tide Harbour and Clear Harbour pages (2026-12-13).
# apply(html, line) rewrites MAP_SVG, MAP_DATA, MAP_PLATES, WORLD_PLACES and JR_STOPS of a built page.
import re, json, math, random

J = lambda o: json.dumps(o, ensure_ascii=False)

# ---------------- city map places ----------------
# key: (label EN, name, name_zh, note, img, ins)
TIDE = {
 '1': ("THE HARBOUR LIGHT", "The Harbour Light & the Seal Rocks", "旧港灯与海豹礁", "The rocks below the old harbour light: Martin buries the seal here, and the seals come back.", "", []),
 '2': ("ELEANOR'S HOUSE", "Eleanor's House", "Eleanor 的家", "Eleanor's house halfway up the hill; the narrator's attic. After the storm her kitchen feeds the street.", "villa", [['villa_porch', '门廊', 'Porch'], ['villa_parlour', '客厅', 'Parlour'], ['villa_kitchen', '厨房', 'Kitchen'], ['villa_attic', '阁楼', 'Attic room']]),
 '3': ("TOM'S KITCHEN", "Tom's Kitchen", "Tom 的厨房", "The stone cottage at the end of Pier Road: Tom's kitchen, readings, meetings and the families' table.", "tom_cottage", [['cottage_kitchen', 'Tom 的厨房', "Tom's kitchen"], ['cottage_parlour', 'Tom 的前厅', "Tom's front room"]]),
 '4': ("THE CHAPEL ON THE HILL", "The Chapel on the Hill", "山坡上的小教堂", "An old stone chapel, empty for twenty years, until Brother Amos lights it again and calls the Singing holy.", "", []),
 '5': ("CITY HALL", "City Hall", "市政厅", "Council votes, the committee on Phase Two and, at last, the vote on the water. The 1st hearing moves to the old cathedral.", "city_hall", [['city_hall_chamber', '议事厅', 'Council chamber'], ['city_hall_lobby', '大堂', 'City Hall lobby'], ['committee_room', '委员会室', 'Committee room']]),
 '6': ("PIER ROAD", "Pier Road & the Old Well", "码头路与旧井", "The poorest, lowest street, where Phase Two stopped. Under the pier, the old pump well goes down to the tide.", "pier_road", [['pier_six', '码头', 'The pier']]),
 '7': ("BAYLINE SHIPYARD", "Bayline Shipyard", "Bayline 工程公司", "The old shipyard where the narrator works on the wall with Elena and Marco.", "bayline", [['bayline_office', 'Bayline 办公室', 'Bayline office'], ['bayline_meeting', '会议室', 'Meeting room'], ['elena_office', 'Elena 的办公室', "Elena's office"]]),
 '8': ("THE HARBOUR CLINIC", "The Harbour Clinic", "港口诊所", "Dr Rose's clinic, where the headaches are first turned into a table.", "clinic", [['clinic_corridor', '诊所走廊', 'Clinic corridor']]),
 '9': ("HARBOUR CREST TOWER", "Harbour Crest Tower", "Harbour Crest 大厦", "Hale's company on the hill; the trustee who signs for Saltgrass works in the same building.", "tower", [['tower_lobby', '大堂', 'Tower lobby'], ['tower_boardroom', '会议厅', 'Tower boardroom']]),
 '10': ("THE HARBOUR LEDGER", "The Harbour Ledger", "Harbour Ledger 报社", "Nora's newspaper above the laundromat: Saltgrass, the derivative, the letter in the old safe.", "ledger", [['ledger_newsroom', '编辑部', 'Newsroom'], ['ledger_archive', '档案室', 'Archive']]),
 '11': ("CHO'S BASEMENT", "Faculty of Arts · Cho's Basement", "文学院 · Cho 的地下室", "The standing readings are held in the basement under the faculty library; both dice are thrown here.", "faculty_arts", [['library_hall', '地下阅览室', 'Library basement'], ['dean_office', '院长办公室', "Dean's office"]]),
 '12': ("PATEL'S LABORATORY", "Patel's Laboratory", "Patel 的实验室", "Where the well water shows its grey points of spent light.", "patel_lab", [['lab_sensor_room', '传感器室', 'Sensor room']]),
 '13': ("THE HOSPITAL", "The Hospital", "大学医院", "The hospital Hale offers to build if Maya will back the concrete wall.", "hospital", []),
 '14': ("THE ARENA", "The Arena", "体育馆", "The old hockey arena: Hale's offer to Maya, the by-election debates and the count.", "arena", [['arena_corridor', '走廊', 'Arena corridor']]),
 '15': ("THE HEARING ROOM", "The Hearing Room", "听证室", "The wooden room with the large clock: the inquiry, then the tribunal and its verdict.", "courthouse", [['courtroom', '听证室', 'Hearing room'], ['court_corridor', '走廊', 'Corridor']]),
 '16': ("ASHCOMBE CASTLE", "Ashcombe Castle", "Ashcombe 城堡", "The old castle on the ridge above the city.", "castle", []),
 '17': ("BRIDGE OF TIDES", "Bridge of Tides", "潮汐桥", "The old bridge joining the hill and Lower Harbour.", "bridge", []),
 '18': ("ENGINES & RESERVOIR", "The Engines & the Reservoir", "光引擎与蓄水池", "The engine house on the hill; behind it the old reservoir and the valve house where the pipe begins.", "engines", [['engine_control', '控制室', 'Engine control room']]),
 'A': ("THE FOREST LODGE ↑", "The Lodge at the Forest's Edge", "林边旅馆", "Where the city ends and the forest begins: the hotel where Varga spends the winter.", "northern_woods", []),
 'B': ("THE COASTAL RESERVE →", "The Coastal Reserve", "海岸保护区", "The salt marsh up the coast that Leo copies for the green wall.", "salt_marsh", []),
 'C': ("ACROSS THE OCEAN", "Across the Ocean", "大洋彼岸", "Hale's partner abroad, and the bank behind the trustee's money.", "", []),
 'D': ("THE DREAMS", "The Dreams", "梦里的河", "The river and the stepping stones: the boy stops in the middle, then walks on.", "dream_river", []),
 'E': ("THE CHILDHOOD SEASIDE", "The Childhood Seaside", "童年的海边", "The narrator's childhood home.", "childhood_seaside", []),
}
CLEAR = {
 '1': ("THE BUS STOP", "Main Street Bus Stop", "主街车站", "The last stop of the bus. Frank meets the narrator here with his truck and his dog.", "", []),
 '2': ("ELEANOR & FRANK'S FARM", "Eleanor & Frank's Farmhouse", "Eleanor 和 Frank 的农舍", "A small farmhouse at the edge of the marsh, with the attic room over the water. The kitchen is where everything is decided.", "", []),
 '3': ("TOM'S KITCHEN", "Tom's Kitchen", "Tom 的厨房", "Tom cooks for anyone who comes; his kitchen takes water every year and is used to it.", "", []),
 '4': ("THE SHORE ROAD", "The Shore Road", "海边路", "The empty houses that a company with no name buys, and the fish club later fills with visitors.", "", []),
 '5': ("THE TOWN OFFICE", "The Town Office", "镇政府", "The harbour commission, the town council and, later, the county meetings.", "", []),
 '6': ("THE SEA WALL", "The Old Wooden Sea Wall", "老木堤", "A small wooden wall that does little on its own; the marsh behind it does the real work.", "", []),
 '7': ("THE HARBOUR OFFICE", "The Harbour Office", "港务办公室", "Where the narrator works for Elena, measuring the wall and the marsh.", "bayline_office", []),
 '8': ("THE SHOP", "The Shop on Main Street", "主街商店", "Where people talk about Hale's plan: 'we can't eat a marsh'.", "", []),
 '9': ("CHO'S HOUSE", "Professor Cho's House", "Cho 教授的家", "A narrow house near the castle, books on every wall; the standing readings happen in her kitchen.", "", []),
 '10': ("THE BOAT HOUSE", "The Boat House & Smoke House", "船屋与熏鱼房", "Home of the fish club: Leo's smoke house, Frank's books, three rooms for visitors.", "", []),
 '11': ("THE NATURE SCHOOL", "The Nature School", "自然学校", "Leo's small school; twelve children in yellow boots, later the Young Fishers.", "", []),
 '12': ("THE TOWN LIBRARY", "The Town Library", "镇图书馆", "Frank gives copies of his notebooks to the library's history collection.", "", []),
 '13': ("THE HOSPITAL", "The Hospital", "医院", "Martin helps here three days a week, and knows every fisher in town from it.", "", []),
 '14': ("THE FOOTBALL FIELD", "The Football Field", "足球场", "The Marsh Festival match: the town beats the champions in the last minute.", "", []),
 '15': ("THE SCHOOL HALL", "The School Hall", "学校礼堂", "The town meeting, the festival, the election debate; later eight beds for visitors.", "", []),
 '16': ("THE OLD CASTLE", "The Old Castle", "老城堡", "An old castle on the hill above the town; the marsh runs from here to the river.", "castle", []),
 '17': ("THE OLD BRIDGE", "The Old Bridge", "老桥", "The bridge over the river into town.", "", []),
 '18': ("THE CHURCH ON THE HILL", "The Church on the Hill", "山上的教堂", "Eleanor and Frank were wed here; on the night of the storm Leo moves his school into it.", "", []),
 'A': ("THE HILL FARMS & FAIR ↑", "The Hill Farms & the County Fair", "山里的农场与县集市", "The Santos family's farm in the hills, and the county fair in the next town.", "", []),
 'B': ("THE OLD MARSH →", "The Old Marsh", "老盐沼", "Never filled, so it is the town's wall: it drinks the storm and lets the water go slowly.", "salt_marsh", []),
 'C': ("ACROSS THE OCEAN", "Across the Ocean", "大洋彼岸", "Far places that only reach the town as news.", "", []),
 'D': ("THE DREAMS", "The Dreams", "梦里的河", "The river and the road home: this boy turns back.", "dream_river", []),
 'E': ("THE CHILDHOOD SEASIDE", "The Childhood Seaside", "童年的海边", "The narrator's childhood home.", "childhood_seaside", []),
}
# chapter -> places (first = journey stop)
JR_T = {'t0': ['D'], 't1': ['2'], 't2': ['7', '6'], 't3': ['11'], 't4': ['2'], 't5': ['6', '10'], 't6': ['3', '10'], 't7': ['5'], 't8': ['11', '5'],
        't9': ['10', '9'], 't10': ['14', '13'], 't11': ['11', '5'], 't12': ['6', '2', 'D'], 't13': ['6', '2'], 't14': ['8', '3'], 't15': ['15', '9'],
        't16': ['3', '11'], 't17': ['12', '15'], 't18': ['14', '6'], 't19': ['2', '15'], 't20': ['1', '4'], 't21': ['6', '18'], 't22': ['18', '4'],
        't23': ['15', '5', '14'], 't24': ['A', '10', 'C'], 't25': ['5', '6'], 't26': ['11', '2'], 't27': ['15', '6', '1'], 't28': ['6', '1', 'D']}
JR_C = {'c0': ['D'], 'c1': ['1', '2'], 'c2': ['7', 'B', '6', '11'], 'c3': ['2'], 'c4': ['9'], 'c5': ['5', '8', '2'], 'c6': ['2'], 'c7': ['15'],
        'c8': ['9', '12'], 'c9': ['14', '15', '3'], 'c10': ['6', 'B', '3', '18', '2', 'D'], 'c11': ['5', '10', '13'], 'c12': ['A', '10', '15'],
        'c13': ['15', '4', 'A', '9'], 'c14': ['5', '4', '2']}

# ---------------- world plate ----------------
WORLD_T = {
 'H': ("TIDE HARBOUR", "Tide Harbour", "潮港", "A city halfway through its change: half-built towers on the hill, Pier Road and the old well below. Open the city map to see every place.", None),
 'A': ("THE NORTHERN WOODS", "The Northern Woods", "北方森林", "Where the city ends and the forest begins: Varga's winter lodge. Brother Amos was a missionary in the north for thirty years.", ['t24']),
 'B': ("THE COASTAL RESERVE", "The Coastal Reserve", "海岸保护区", "The salt marsh that swallows the storm surge: the model for Leo's green wall.", []),
 'C': ("ACROSS THE OCEAN", "Across the Ocean", "大洋彼岸", "Hale's partner in another country, and the foreign bank behind the trustee's money.", ['t9', 't24']),
 'D': ("THE DREAMS", "The Dreams", "梦里的河", "The boy on the stone in the middle of the river, who at last walks on.", ['t0', 't12', 't28']),
 'E': ("THE CHILDHOOD SEASIDE", "The Childhood Seaside", "童年的海边", "The narrator's home far away.", []),
 'T': ("THE TIDE TRENCH", "The Tide Trench", "潮沟", "Where the deep tide rises. Under the Pier Road well the engine water meets it.", ['t16', 't17']),
 'W': ("THE SKY CREATURES", "The Sky Creatures", "天上的巨兽", "The huge silver creatures; in Part Two the sick on Pier Road begin to sing their language.", ['t3', 't16', 't28']),
}
WORLD_C = {
 'H': ("CLEAR HARBOUR", "Clear Harbour", "晴港", "A small town under a clear sky: no towers, no fog, no engines, only the marsh and the glowing bay. Open the town map to see every place.", None),
 'A': ("THE HILL FARMS", "The Hill Farms", "山里的农场", "The Santos farm in the hills, and the county fair in the next town.", ['c12', 'c13']),
 'B': ("THE RIVAL TOWN", "The Rival Town", "海边的对手镇", "The town up the coast: football champions, and the town that 'would take the deal' in 1998.", ['c3', 'c9']),
 'C': ("ACROSS THE OCEAN", "Across the Ocean", "大洋彼岸", "The Philippines, where the Santos family came from.", ['c12']),
 'D': ("THE DREAMS", "The Dreams", "梦里的河", "The boy who turned back and rode home, and the two boys he waves to.", ['c0', 'c10']),
 'E': ("THE CHILDHOOD SEASIDE", "The Childhood Seaside", "童年的海边", "The narrator's home far away.", []),
 'T': ("THE GLOWING BAY", "The Glowing Bay", "发光的海湾", "Nobody here pulls the light out of the water; the bay glows by itself every night.", ['c1', 'c12']),
 'W': ("THE SKY CREATURES", "The Sky Creatures", "天上的巨兽", "Silver creatures that cross the clear sky; Maya speaks for them in the readings.", ['c1', 'c4', 'c8', 'c13']),
}

# ---------------- svg helpers ----------------
def _w_en(t): return len(t) * 8.8 + 18
def _w_zh(t): return sum(17 if ord(ch) > 0x2e80 else 8 for ch in t) + 22

def ribbon(x0, y0, x1):
    m = (x0 + x1) / 2; f = lambda v: f'{v:.1f}'
    o = [f'<path d="M{f(x0+6)} {f(y0+7)} h-16 q-12 0 -12 14 q0 14 12 14 h16 z" fill="#f6efdc" stroke="#1c1a17" stroke-width="1.1"/>',
         f'<path d="M{f(x0-10)} {f(y0+7)} q-10 4 -6 12 q4 6 9 2 q3 -4 -1 -6" fill="none" stroke="#1c1a17" stroke-width="1"/>',
         f'<path d="M{f(x0+6)} {f(y0+37)} l6 -5 v-28" fill="#1c1a17" stroke="#1c1a17" stroke-width=".9"/>']
    o += [f'<line x1="{f(x0+d)}" y1="{f(y0+9)}" x2="{f(x0+d)}" y2="{f(y0+35)}" stroke="#1c1a17" stroke-width=".45"/>' for d in (3, 0, -3, -6)]
    o += [f'<path d="M{f(x1-6)} {f(y0+7)} h16 q12 0 12 14 q0 14 -12 14 h-16 z" fill="#f6efdc" stroke="#1c1a17" stroke-width="1.1"/>',
          f'<path d="M{f(x1+10)} {f(y0+7)} q10 4 6 12 q-4 6 -9 2 q-3 -4 1 -6" fill="none" stroke="#1c1a17" stroke-width="1"/>',
          f'<path d="M{f(x1-6)} {f(y0+37)} l-6 -5 v-28" fill="#1c1a17" stroke="#1c1a17" stroke-width=".9"/>']
    o += [f'<line x1="{f(x1+d)}" y1="{f(y0+9)}" x2="{f(x1+d)}" y2="{f(y0+35)}" stroke="#1c1a17" stroke-width=".45"/>' for d in (-3, 0, 3, 6)]
    o += [f'<path class="rib" d="M{f(x0)} {f(y0)} Q{f(m)} {f(y0-6)} {f(x1)} {f(y0)} L{f(x1)} {f(y0+32)} Q{f(m)} {f(y0+26)} {f(x0)} {f(y0+32)} Z" fill="#f6efdc" stroke="#1c1a17" stroke-width="1.4"/>',
          f'<path d="M{f(x0+4)} {f(y0+3)} Q{f(m)} {f(y0-3)} {f(x1-4)} {f(y0+3)}" fill="none" stroke="#1c1a17" stroke-width=".5"/>']
    return ''.join(o), m

def relabel(svg, key, en, zh):
    """Rewrite the ribbon + labels of one marker (city map or world plate)."""
    pat = re.compile(r'(<g class="map-marker" data-place="' + re.escape(key) + r'"[^>]*>\n)(.*?)(\n</g>)', re.S)
    m = pat.search(svg)
    if not m: raise KeyError(key)
    body = m.group(2)
    r = re.search(r'<path class="rib" d="M([\d.]+) ([\d.]+) Q[\d.]+ [\d.]+ ([\d.]+) [^>]*/>', body)
    x0, y0, x1 = float(r.group(1)), float(r.group(2)), float(r.group(3))
    st = body.rfind('<path d="M', 0, body.rfind(' h-16 q-12 0 -12 14', 0, r.start()) + 1)
    en_i = body.index('/>', r.end()) + 2           # the thin line just after the rib
    cx = float(re.search(r'<circle class="mk" cx="([\d.]+)"', body).group(1))
    w = max(_w_en(en), _w_zh(zh), 60)
    if x0 > cx: nx0, nx1 = x0, x0 + w
    elif x1 < cx: nx0, nx1 = x1 - w, x1
    else: mid = (x0 + x1) / 2; nx0, nx1 = mid - w / 2, mid + w / 2
    if nx0 < 14: nx0, nx1 = 14, 14 + w
    if nx1 > 1586: nx0, nx1 = 1586 - w, 1586
    rb, mid = ribbon(nx0, y0, nx1)
    body = body[:st] + rb + body[en_i:]
    body = re.sub(r'(<g class="lbl-en"><text x=")[\d.]+(" [^>]*>)[^<]*(</text>)', lambda q: q.group(1) + f'{mid:.1f}' + q.group(2) + esc(en) + q.group(3), body, 1)
    body = re.sub(r'(<g class="lbl-zh"><text x=")[\d.]+(" [^>]*>)[^<]*(</text>)', lambda q: q.group(1) + f'{mid:.1f}' + q.group(2) + esc(zh) + q.group(3), body, 1)
    return svg[:m.start()] + m.group(1) + body + m.group(3) + svg[m.end():]

def esc(t): return t.replace('&', '&amp;').replace("'", '&#8217;').replace('<', '&lt;')

def set_text(svg, old, new, count=0):
    n = svg.count('>' + old + '<')
    if not n: raise KeyError(old)
    return svg.replace('>' + old + '<', '>' + new + '<') if not count else svg.replace('>' + old + '<', '>' + new + '<', count)

def marker_xy(svg, key):
    m = re.search(r'data-place="' + re.escape(key) + r'"[^>]*>\n.*?<circle class="mk" cx="([\d.]+)" cy="([\d.]+)"', svg, re.S)
    return float(m.group(1)), float(m.group(2))

def footprints(svg, route):
    """Replace the footprints with a trail through the given places, in order."""
    svg = re.sub(r'<use href="#foot"[^>]*/>\n?', '', svg)
    pts = [marker_xy(svg, k) for k in route]
    out = []; side = 1
    for (ax, ay), (bx, by) in zip(pts, pts[1:]):
        d = math.hypot(bx - ax, by - ay)
        if d < 40: continue
        ang = math.atan2(by - ay, bx - ax); rot = math.degrees(ang) + 90
        n = int((d - 40) // 52)
        for i in range(1, n + 1):
            t = (20 + i * (d - 40) / (n + 1)) / d
            px = ax + (bx - ax) * t - math.sin(ang) * 5 * side; py = ay + (by - ay) * t + math.cos(ang) * 5 * side
            side = -side
            out.append(f'<use href="#foot" transform="translate({px:.1f} {py:.1f}) rotate({rot:.0f}) scale(.7)" opacity=".6"/>')
    k = svg.index('<g class="map-marker"')
    return svg[:k] + '\n'.join(out) + '\n' + svg[k:]

def route_of(jr):
    seen = []; 
    for cid, ks in jr.items():
        k = ks[0]
        if k.isdigit() and (not seen or seen[-1] != k): seen.append(k)
    # visit each place once, in order of first appearance
    r = []
    for k in seen:
        if k not in r: r.append(k)
    return r

# ---------------- page constants ----------------
def _get(s, name):
    i = s.index(f'const {name} = ') + len(f'const {name} = '); j = s.index('\n', i)
    return i, j, json.loads(s[i:j].rstrip().rstrip(';'))
def _put(s, i, j, obj):
    return s[:i] + J(obj) + ';' + s[j:]

def apply(s, line):
    P = TIDE if line == 'tide' else CLEAR
    JR = JR_T if line == 'tide' else JR_C
    W = WORLD_T if line == 'tide' else WORLD_C
    allch = list(JR.keys())
    # --- city map svg ---
    i, j, svg = _get(s, 'MAP_SVG')
    if line == 'clear':
        import clear_svg; svg = clear_svg.transform(svg)
        for a, b in [('CRESTVIEW', 'THE HILL'), ('上城', '山坡'), ('LOWER HARBOUR', 'THE TOWN'), ('下城', '镇子'),
                     ('UNIVERSITY HILL', 'WEST HILL'), ('大学山', '西坡'), ('THE HARBOUR', 'THE BAY'), ('港湾', '海湾'),
                     ('two hours up the coast', 'along the shore'), ('向北两小时', '沿着海边'), ('a few hours north', 'into the hills'), ('向北几小时', '山里')]:
            try: svg = set_text(svg, a, b)
            except KeyError: pass
    if line == 'tide':
        for a, b in [('a few hours north', 'where the city ends'), ('向北几小时', '城市的尽头')]: svg = set_text(svg, a, b)
    for k, v in P.items(): svg = relabel(svg, k, v[0], v[2])
    svg = footprints(svg, route_of(JR))
    s = s[:i] + J(svg) + ';' + s[j:]
    # --- places ---
    i, j, md = _get(s, 'MAP_DATA')
    places = {}
    for k, v in P.items():
        old = md['places'].get(k, {})
        places[k] = {'name': v[1], 'en': v[2], 'chs': [c for c in allch if k in JR[c]], 'note': v[3], 'name_zh': v[2], 'img': v[4], 'ins': v[5]}
    md['places'] = places
    s = _put(s, i, j, md)
    # --- journey stops ---
    a = s.index('const JR_STOPS = '); b = s.index(';', s.index('}', a)) + 1
    s = s[:a] + 'const JR_STOPS = ' + J(JR) + ';' + s[b:]
    s = re.sub(r"const JR_PLACE_OVERRIDE = \{[^}]*\};", "const JR_PLACE_OVERRIDE = {};", s, 1)
    # --- plates ---
    i, j, mp = _get(s, 'MAP_PLATES')
    for k in list(mp):
        mp[k]['svg'] = re.sub(r'（第 ?\d+ 章）', '', mp[k]['svg'])
        mp[k]['svg'] = re.sub(r'\s*\((?:Ch\.|ch\.) ?\d+\)', '', mp[k]['svg'])
    wsvg = mp['world']['svg']
    for k, v in W.items(): wsvg = relabel(wsvg, k, v[0], v[2])
    for a_, b_ in ([('THE NEW WORLD', 'THE NEW WORLD')] if line == 'tide' else [('the long way here', 'the long way here')]):
        pass
    if line == 'clear':   # a small town: no towers on the world plate either
        wsvg, n = re.subn(r'<rect x="(358|366|374|382|390)" y="5(27|19|25|15|23)" width="7" height="\d+" fill="#f6efdc" stroke="#1c1a17" stroke-width="1"/>\n?', '', wsvg)
        assert n == 5, n
        wsvg = wsvg.replace('<ellipse cx="420" cy="555" rx="70" ry="45" fill="#f2cf6e" fill-opacity="0.6"/>', '<ellipse cx="420" cy="555" rx="70" ry="45" fill="#bcd3a2" fill-opacity="0.55"/>')
    mp['world']['svg'] = wsvg; mp['world']['chs'] = allch
    if line == 'tide':
        hs = mp['harbour']['svg']
        for a_, b_ in [('Grace 的商店广场', '港口诊所'), ('the square', 'the harbour clinic'), ('六号码头遗址', '码头路与旧抽水井'),
                       ('ruins of Pier Six', 'Pier Road &amp; the old well'), ('Tom 的石头小屋', 'Tom 的厨房'), ('where the fog begins', "Tom's kitchen")]:
            if a_ in hs: hs = hs.replace(a_, b_)
        mp['harbour']['svg'] = hs
        mp['harbour']['chs'] = [c for c in allch if any(k in JR[c] for k in ('3', '6', '8', '10', '7', '1'))]
        mp['tide']['chs'] = ['t3', 't6', 't16', 't17', 't21', 't26']
        mp['wraith']['chs'] = ['t3', 't16', 't26', 't28']
        mp['castle']['chs'] = []
        mp.pop('castle', None)
    else:
        mp.pop('harbour', None); mp.pop('castle', None)
        mp['tide']['name'] = 'The other cities (seen in readings)'; mp['tide']['chs'] = ['c4', 'c8', 'c13']
        mp['wraith']['name'] = 'Sky creatures'; mp['wraith']['chs'] = ['c1', 'c4', 'c9', 'c13']
    s = _put(s, i, j, mp)
    # --- world places ---
    i, j, wp = _get(s, 'WORLD_PLACES')
    for k, v in W.items():
        wp[k] = {'name': v[1], 'en': v[2], 'chs': (v[4] if v[4] is not None else [c for c in allch if c not in (allch[0],)]), 'note': v[3], 'name_zh': v[2]}
    s = _put(s, i, j, wp)
    return s
