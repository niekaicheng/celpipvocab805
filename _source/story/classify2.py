import json,re,collections
rows=json.load(open('rows2.json'))
DEF={'prologue':'dream_river','p25':'villa','p2':'bayline_office','p7':'tom_cottage','downhill':'pier_road','p12':'oakridge',
'dream2':None,'p1':'city_hall_chamber','p28':'pier_six','p15':'city_hall','p26':'bayline_office','p14':'villa','p10':'bayline_office',
'p13':'grace_store','p29':'ledger','p22':'faculty_arts','p21':'patel_lab','p17':'clinic','memory3':'childhood_seaside','p4':'bayline_office',
'p24':'arena','p27':'tower_room','p6':'courthouse','p16':'bayline_office','dark':'city_overview','vote':'city_hall_chamber','p20':'castle',
'p18':'northern_woods','p5':'northern_woods','p8':'salt_marsh','p19':'mediterranean','p9':'castle','p11':'castle_hall','p23':'castle',
'bridge':'bridge','epilogue':'dream_river'}
OVR={'p4_s13':'clinic','p4_s14':'clinic','p4_s24':'clinic','p4_s33':'clinic','p4_s37':'clinic','p4_s40':None,'p4_s53':None,'p16_s1':None,'p16_s3':None,'p16_s7':None,'p16_s9':None,'p16_s20':None,'p16_s24':None,'p16_s30':None,'p16_s31':None,'p16_s35':None,'dark_s31':None,'dark_s38':None,'vote_s38':None,'p19_s3':None,'p19_s44':None,'p23_s32':None,'p23_s39':None,'vote_s4':'villa_attic','vote_s10':'villa_attic','vote_s18':'villa_attic','vote_s46':'villa_attic','epilogue_s21':'villa_attic','vote_s40':'tom_cottage','vote_s42':'tom_cottage','vote_s44':'tom_cottage','vote_s22':'ledger','p9_s1':'city_hall_chamber','p6_s6':None,'p6_s9':None,'p6_s11':None,'p6_s15':None,'p6_s48':'city_overview','p6_s39':'courtroom','p2_s46':'yacht','p2_s64':'yacht','p2_s82':'yacht','p2_s85':'yacht','p2_s86':'yacht','p2_s87':'bayline_office','p2_s96':'bayline_office','p17_s1':'pier_road','p17_s3':'pier_road','p17_s8':'pier_road','p17_s11':'pier_road','p24_s8':None,'p24_s52':None,'p7_s1':'bayline_office','downhill_s4':None,'p12_s1':'oakridge','p12_s26':None,'p22_s5':'faculty_arts','p22_s11':'faculty_arts','p8_s12':'salt_marsh','p8_s21':None,'bridge_s32':'bridge'}
def has(t,rx): return re.search(rx,t) is not None
def place(r):
    ch=r['ch']; t=re.sub(r'\([^()]*:1\.[23]\)','',r['core']).lower()
    k=r['file'][6:-4]
    if k in OVR: return OVR[k]
    if ch=='p27': return 'tower_room'
    if ch=='downhill' and has(t,r'pawn|steps|dock workers'): return 'pier_road'
    if ch=='p6' and has(t,r'outside'): return 'courthouse'
    if ch=='p15' and has(t,r'march|demonstration|marchers|truck|crowd|police|steps'): return 'city_hall'
    if has(t,r'close-up|closeup|\bmontage\b|diagram|spreadsheet|headlines?\b|newspaper with|\bscreens?\b|map of|map spread|registry page|\blabel\b|vials? spilling|banknotes|hologram of|hologram showing|searching the hologram'): return None
    if has(t,r'\btram\b|maglev|ship deck|voyage'): return None
    if has(t,r'telescope') and ch!='memory3': return 'tower_room'
    if ch=='memory3': return 'tower_room' if has(t,r'top of|floor-to-ceiling') else 'childhood_seaside'
    if ch=='p2': return 'yacht' if has(t,r'yacht|scarlet-lit table|black tie|ice sculpture') else ('bayline' if has(t,r'shipyard building') else 'bayline_office')
    if has(t,r'\battic\b') and ch in ('p25','dark','vote','epilogue'): return 'villa_attic'
    if ch=='epilogue' and has(t,r'windowsill'): return 'villa_attic'
    if ch in ('p25','p14','p8','p12','p15','dark','vote') and has(t,r'kitchen|hallway|table\b'): return 'villa_kitchen' if ch in ('p25','p14','p8') else None
    if has(t,r'bedridden|by the old man.s bed'): return None
    if has(t,r'villa porch|\bporch\b') and ch in ('p25','p14','p12','p15','dark'): return 'villa'
    if ch=='p7': return 'cottage_kitchen' if has(t,r'kitchen|inside|sink|faucet|\bwall\b|\btin\b|cellar|flooded cottage|repairs|pipes') else 'tom_cottage'
    if ch in ('p1','vote','p12','p15'):
        if has(t,r'council chamber|city hall chamber|public gallery|packed chamber|council table|chamber|podium|councillor|mayor|regulator|ballot'): return 'city_hall_chamber'
        if has(t,r'city hall|march|demonstration|marchers|police line|crowd'): return 'city_hall'
    if ch in ('downhill','p13'):
        if has(t,r'grocery|shopkeeper|cash register|counter|shop\b|collaps|on the floor|police officer writing'):
            return 'grace_store' if has(t,r'across a square|across the square|chain store') else 'grace_interior'
    if ch=='downhill' and has(t,r'intake pipes|humming grey fence'): return 'engines'
    if ch in ('dark','p16') and has(t,r'intake pipes|light engine|engines? (going|falling)'): return 'engines'
    if ch=='dark' and has(t,r'pawn'): return 'pier_road'
    if ch in ('dark','p17','p4') and has(t,r'\bclinic\b|giving birth|generator'): return 'clinic'
    if ch=='p6': return 'courtroom' if has(t,r'courtroom|witness|jury|judge\b|lawyer|prosecut|verdict|testif|\btrial\b|gallery|acquit|convict') else 'courthouse'
    if ch=='p22': return 'lecture_hall' if has(t,r'lecture|class|students|\bhall\b|podium|seminar|\broom\b|desk|lectern|audience') else 'faculty_arts'
    if ch=='p20':
        if has(t,r'shrine|glowing pool|pool\b|round chamber|carving|engraved|steps going down'): return 'shrine'
        if has(t,r'\btable\b|candlelight|evidence bag'): return None
        return 'castle'
    if ch in ('p9','p11','p23'):
        if has(t,r'great hall|portraits|rooms|auction|bidding|kitchen|\blots\b|gavel|inside|indoors|hall\b'): return 'castle_hall'
        return 'castle'
    if ch=='p8':
        if has(t,r'ferry'): return 'ferry_landing'
        if has(t,r'flood|chest-deep|storm|floodwall|street'): return None if has(t,r'chest-deep|carrying') else 'tom_cottage'
        if has(t,r'\bbus\b|drawing|drew|desk|office'): return None
        return 'salt_marsh'
    if ch=='p19':
        if has(t,r'planning|map'): return None
        return 'mediterranean'
    if ch=='p5' and has(t,r'bay|polluted'): return 'northern_woods'
    if ch=='p4':
        if has(t,r'newspaper office|the editor'): return 'ledger'
    if ch in ('p26','p10','p16','p14','p4') and has(t,r'office|desk|meeting|corridor|coffee machine|cubicle|whiteboard|engineers|team|colleagues|staff'): return 'bayline_office'
    if ch=='p28' and has(t,r'\bfog\b|river bend|warehouses|hologram|crowd|presentation|engineer'): return 'pier_six'
    return DEF[ch]
for r in rows: r['place']=place(r)
json.dump(rows,open('rows3.json','w'),ensure_ascii=False)
if __name__=='__main__':
    print(collections.Counter(r['place'] for r in rows).most_common())
    for r in rows:
        if r['place']!=DEF[r['ch']]:
            c=re.sub(r'\([^()]*:1\.[23]\)','',r['core']); c=re.sub(r'\s+',' ',c)
            print(f"{r['file'][6:-4]:16} {str(r['place']):18} {c.strip(' ,')[-95:]}")
