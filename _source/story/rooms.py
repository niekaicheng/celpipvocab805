import json,re,random,collections
# map place -> exterior, rooms
G={
'1':('ferry_landing',['ferry_waiting']),
'2':('villa',['villa_porch','villa_parlour','villa_kitchen','villa_attic']),
'3':('tom_cottage',['cottage_kitchen','cottage_parlour']),
'4':('oakridge',['hollis_study','oakridge_hall']),
'5':('city_hall',['city_hall_chamber','city_hall_lobby','committee_room']),
'6':('pier_six',['warehouse_interior']),
'7':('bayline',['bayline_office','bayline_meeting','elena_office','yacht_deck']),
'8':('grace_store',['grace_interior','grace_backroom','saltline_interior','pier_road']),
'9':('tower',['tower_room','tower_boardroom','tower_lobby']),
'10':('ledger',['ledger_newsroom','ledger_archive']),
'11':('faculty_arts',['library_hall','lecture_hall','dean_office']),
'12':('patel_lab',['patel_lab','lab_sensor_room']),
'13':('hospital',['clinic','clinic_corridor']),
'14':('arena',['arena','arena_corridor']),
'15':('courthouse',['courtroom','court_corridor','visiting_room']),
'16':('castle',['castle_hall','castle_gallery','castle_kitchen','shrine']),
'17':('bridge',[]),'18':('engines',['engine_control']),
'A':('northern_woods',['log_cabin']),'B':('salt_marsh',[]),'C':('mediterranean',['quay_cafe','ship_cabin']),
'D':('dream_river',['dream_classroom']),'E':('childhood_seaside',[]),
}
GROUP={}
for k,(ext,rooms) in G.items():
    GROUP[ext]=k
    for r in rooms: GROUP[r]=k
# extra sets that belong to a group
GROUP.update({'yacht':'7','city_overview':None})
# keywords that pin a shot to one room
PIN=[(r'council|podium|councillor|mayor|regulator|applaud|public gallery|stage|redistricting|bill\b|vote','city_hall_chamber'),(r'attic','villa_attic'),(r'kitchen|candlelight|on a table|by the table','villa_kitchen'),(r'porch|looking down at the fog|railing','villa_porch'),
 (r'fireplace|armchair|sitting room','villa_parlour'),
 (r'waterline|sink|faucet|pipes|repairs|tin\b','cottage_kitchen'),
 (r'bed\b|bedridden|bandaged','hollis_study'),(r'ballot|neighbourhood meeting','oakridge_hall'),
 (r'yacht|party|black tie|ice sculpture|guests|scarlet light','yacht_deck'),(r'whiteboard|meeting|team gathered|staff meeting|addressing her team','bayline_meeting'),
 (r'glass office|corridor at midnight|coffee machine','elena_office'),
 (r'pawn|vials? |queue','saltline_interior'),(r'tea\b|loan papers|bills','grace_backroom'),(r'counter|cash register|grocery|shop\b|collaps|on the floor','grace_interior'),
 (r'telescope','tower_room'),(r'lobby|arrest','tower_lobby'),
 (r'scarlet wall|wall covered','ledger_newsroom'),(r'printing|minutes','ledger_archive'),
 (r'testif|witness|jury|lawyer|gallery|defence table','courtroom'),(r'guard|attorney|cell\b|visiting','visiting_room'),(r'bench|legs give way','court_corridor'),
 (r'pool|shrine|carv|engraved|steps going down','shrine'),(r'portraits|great hall|stones under glass','castle_gallery' ),(r'kitchen|cooking','castle_kitchen'),
 (r'auction|bidding|lots\b|gavel','castle_hall'),
 (r'locker|corridor','arena_corridor'),(r'court\b|basketball|crowd|stands|game|play','arena'),
 (r'corridor','clinic_corridor'),(r'screen|reading|pulses|monitor','lab_sensor_room'),
 (r'storm at sea|porthole|ship deck','ship_cabin'),(r'café|cafe','quay_cafe'),
 (r'cabin','log_cabin'),
]
OUTDOOR=r'\b(patrol|flashlights?|fence|ferry|ashore|stage|choir|audience|lanterns|singing|road|street|fog|steps|beach|forest|shore|river|bridge|marsh|sky|lawn|garden|dock|pier|square|stall|carnival|gates|drive|terrace|truck|march|marchers|crowd outside|outside|hill|tram stop|campfire|expedition|hiking|walkway|reeds|quay|cliff|summit|wild|cove|lake|sea\b|waterfront|bank)\b'
CHROOM={'p21':'patel_lab','p1':'city_hall_chamber','p11':'castle_hall','dream2':'dream_classroom','p27':'tower_room','p6':'courtroom','p10':'elena_office','p20':'castle_hall','p17':'clinic'}
def assign(items):
    out={}
    for it in items:
        pl=it['place']
        if it['ch']=='dream2': out[it['file']]='dream_classroom'; continue
        g=GROUP.get(pl) if pl else None
        if not g: out[it['file']]=pl; continue
        ext,rooms=G[g]
        t=re.sub(r'\([^()]*:1\.[23]\)','',it['prompt0']).lower()
        pinned=None
        for rx,room in PIN:
            if room in rooms and re.search(rx,t): pinned=room; break
        if pl in ('pier_road','yacht_deck','shrine') and (re.search(OUTDOOR,t) or not pinned): out[it['file']]=pl; continue
        if it['ch'] in CHROOM and not pinned and GROUP.get(CHROOM[it['ch']])==g:
            out[it['file']]=CHROOM[it['ch']] if not (pl==ext and re.search(OUTDOOR,t)) else ext; continue
        if it['ch'] in ('prologue','epilogue'):
            out[it['file']]='villa_attic' if re.search(r'desk|windowsill',t) else pl; continue
        if pinned: out[it['file']]=pinned; continue
        if pl==ext or pl in ('yacht',):
            if re.search(OUTDOOR,t) or not rooms: out[it['file']]=ext if pl!='yacht' else 'yacht_deck'; continue

        # otherwise: a room picked at random, the same for the whole chapter at this place
        indoor=[r for r in rooms if r not in ('pier_road','yacht_deck','shrine','villa_attic','visiting_room','tower_lobby')] or rooms
        rnd=random.Random(it['ch']+g)
        out[it['file']]=rnd.choice(indoor)
    return out
