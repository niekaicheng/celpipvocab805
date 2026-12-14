import json,re,collections
rows=json.load(open('rows2.json'))
DEF={'prologue':'dream_river','p25':'villa','p2':'bayline_office','p7':'tom_cottage','downhill':'pier_road','p12':'oakridge',
'dream2':None,'p1':'city_hall_chamber','p28':'pier_six','p15':'city_hall','p26':'bayline_office','p14':'villa','p10':'bayline_office',
'p13':'grace_store','p29':'ledger','p22':'faculty_arts','p21':'patel_lab','p17':'clinic','memory3':'childhood_seaside','p4':'bayline_office',
'p24':'arena','p27':'tower_room','p6':'courthouse','p16':'bayline_office','dark':'city_overview','vote':'city_hall_chamber','p20':'castle',
'p18':'northern_woods','p5':'northern_woods','p8':'salt_marsh','p19':'mediterranean','p9':'castle','p11':'castle','p23':'castle',
'bridge':'bridge','epilogue':'dream_river'}
# (regex on core+sentence, place) first match wins; None = text only
RULES=[
 (r'close-up|closeup|\bmontage\b|diagram|spreadsheet|headline|newspaper with|on a screen|screens? (showing|about)|map of|registry page|label|vials? spilling|banknotes', None),
 (r'hologram of|hologram showing', None),
 (r'telescope', 'tower_room'),
 (r'yacht|scarlet-lit table|black tie', 'yacht'),
 (r'\btram\b|maglev', None),
 (r'attic', 'villa_attic'),
 (r'kitchen|hallway|bedridden|by the old man.s bed|living room|candlelight', None),
 (r'porch|villa', 'villa'),
 (r'council chamber|city hall chamber|public gallery|packed chamber|council table', 'city_hall_chamber'),
 (r'city hall', 'city_hall'),
 (r'clinic|hospital bed|ward\b', 'clinic'),
 (r'pawn shop|saltline|smokehouse|staircase descending|long concrete staircase', 'pier_road'),
 (r'intake pipes|humming grey fence|light engines?|refiner', 'engines'),
 (r'grocery|chain store|shopkeeper|cash register|counter\b', 'grace_store'),
 (r'newspaper office|laundromat|scarlet wall|the editor', 'ledger'),
 (r'courtroom|courthouse|witness stand|jury|judge', 'courthouse'),
 (r'shrine|glowing pool|pool beneath|round chamber|carving', 'shrine'),
 (r'castle', 'castle'),
 (r'bridge', 'bridge'),
 (r'salt marsh|marsh|reeds|beaver', 'salt_marsh'),
 (r'ferry', 'ferry_landing'),
 (r'stone cottage|cottage', 'tom_cottage'),
 (r'shipyard', 'bayline'),
 (r'basketball court|sports hall|bleachers', 'arena'),
 (r'laboratory|\blab\b|glass sphere', 'patel_lab'),
 (r'river bend|warehouses', 'pier_six'),
 (r'forest|woods', 'northern_woods'),
 (r'office|desk|meeting|corridor|coffee machine|cubicle|whiteboard', None),  # resolved below by chapter
]
OFFICE={'p2','p26','p10','p16','p4','p14'}
def place(r):
    t=(r['core']+' '+r['sent']).lower()
    for rx,pl in RULES:
        if re.search(rx,t):
            if rx.startswith('office'):
                return 'bayline_office' if r['ch'] in OFFICE else ('ledger' if r['ch'] in ('p29',) else DEF[r['ch']])
            return pl
    return DEF[r['ch']]
for r in rows: r['place']=place(r)
json.dump(rows,open('rows2.json','w'),ensure_ascii=False)
c=collections.Counter(r['place'] for r in rows); print(c.most_common())
by=collections.defaultdict(collections.Counter)
for r in rows: by[r['ch']][r['place']]+=1
for k,v in by.items(): print(k,dict(v))
