import json,re,collections,hashlib
base=json.load(open('plate_prompts_running.json'))           # place + char decided earlier (the version now running)
orig={x['file']:x for x in json.load(open('D:/games/celpipvocab805/prompts_v3_story.json'))}
plates={x['file'].split('/')[1].rsplit('_',1)[0]:x for x in json.load(open('D:/games/celpipvocab805/prompts_v3_places.json'))}
OBJ=[('dice',r'\bdice\b','a pair of dark green stone dice glowing softly from within, in a weathered old hand'),
('bottle',r'scarlet (dropper )?bottle|slim scarlet','a slim scarlet glass dropper bottle'),
('vial',r'grey(-blue)? (glass )?vials?|glowing (grey )?vials?|grey vial','small glowing grey-blue glass vials'),
('ironbox',r'iron box','a battered old iron box'),('map',r'old (hand-drawn )?map|big old map|his map','an old hand-drawn map with faint glowing tide lines'),
('scanner',r'scanner (screen|tablet)|tablet scanner|scanner face','a flat grey survey scanner tablet glowing with thin blue lines'),
('telescope',r'telescope','an old brass telescope'),('mudguard',r'mudguard','a loose rattling bicycle mudguard and a bolt'),
('brick',r'a brick smashing','a brick smashing through glass'),('card',r'invitation card','a thick scarlet invitation card'),
('waterline',r'waterline','a perfectly level faint glowing blue waterline on old plaster'),('log',r'survey log|his log|in a notebook','a small survey log notebook filled with tiny handwriting'),
('drawings',r'engineering drawings|real drawings','old engineering drawings of huge intake pipes'),('sphere',r'glass sphere','a glass sphere with glowing liquid inside'),
('coin',r'old coin','an old coin stamped with a wave'),('envelope',r'envelope','an envelope'),('box',r'cardboard box','a cardboard box of old notebooks')]
FOCUS=r'hand|holding|turning|touching|dropping|handing|placing|putting|lifting|between his fingers|in his palm|on the (counter|table|bedside|windowsill)|face down|rolled into|spilling|glowing on|pointing at|writing|close-up|reading|looking through|bending to|staring at|projecting|smashing|kitchen wall'
EMO=r'crying|tears|shocked|stunned|smil|frown|angry|anger|furious|silent|looking away|whisper|sad\b|exhausted|tired|bitter|surprised|tense|worried|grim|guilt|regret|laugh|shout|realisation|uneasy|determined|confess|gentle|remembering|thinking|troubled|embarrassed|wincing|red-faced|grave|apologis|defiant|desperate|calm|steady|overcome|relieved'
GROUP=r'crowd|guests|engineers|councillors|people|children|volunteers|neighbours|workers|team|audience|stakeholders|supporters|archaeologists|group'
WT="(modern day 2020s coastal city with glowing tidelight technology:1.1), "
STYLE_SPLIT=', painterly concept art'
NEG_SMALL=", tiny figures, distant figures, small people, extreme wide shot, empty room"
SHOT={
 'wide':  ("(wide establishing shot, the whole setting visible, people small within the scene:1.25), ",0.62,[0.88,1.0]),
 'medium':("(medium shot, characters large in the foreground, waist-up, filling most of the frame, expressive faces:1.3), ",0.82,[0.5,0.7]),
 'mwide': ("(medium-wide shot, a group of people in the setting, full figures:1.2), ",0.78,[0.6,0.8]),
 'close': ("(close-up shot, head and shoulders, the face filling the frame, emotional expression, shallow depth of field:1.3), ",0.86,[0.35,0.5]),
 'insert':(None,0.9,[0.3,0.45]),
}
def sig(it): return hashlib.md5(json.dumps([it['prompt'],it['negative'],it.get('place'),it.get('denoise'),it.get('zoom') if it.get('shot') in ('wide','close','insert','mwide') else None],ensure_ascii=False).encode()).hexdigest()[:12]
def core_of(p):
    c=re.sub(r'\([^()]*:1\.[23]\)','',p).lower(); return re.sub(r'painterly concept art.*','',c)
out=[]; stats=collections.Counter(); prev={}; lastplace={}; runs={}; estab={}
for b in base:
    o=orig[b['file']]; ch=re.match(r'story_(.+)_s\d+',b['file']).group(1)
    c=core_of(o['prompt']); pl=b.get('place')
    nchar=len(re.findall(r'\([^()]*(man|woman|boy|girl)[^()]*:1\.[23]\)',o['prompt']))
    obj=next(((n,d) for n,rx,d in OBJ if re.search(rx,c)),None)
    p=prev.get(ch)
    first=p is None
    lastpl=lastplace.get(ch)
    run=runs.get(ch,0)
    if re.search(r'dreamlike|montage|hologram|screen|map of|headline|newspaper|diagram|spreadsheet',c) and not obj: kind='keep'
    elif obj and (re.search(FOCUS,c) or not b['char']) and (p is None or p[0]!='insert'): kind='insert'
    elif first or (pl and lastpl and pl!=lastpl and pl not in estab.setdefault(ch,set())): kind='wide'
    elif b['char'] and re.search(GROUP,c): kind='mwide'
    elif b['char'] and nchar==1 and (re.search(EMO,c) or run>=3) and p[0]!='close': kind='close'
    elif b['char']: kind='medium'
    else: kind='keep'
    prev[ch]=(kind,pl)
    if pl: lastplace[ch]=pl; estab.setdefault(ch,set()).add(pl)
    runs[ch]=run+1 if kind in ('medium','keep') else 0
    body=o['prompt']; neg=o['negative']
    if kind=='insert':
        body=re.sub(r'\([^()]*(man|woman|boy|girl)[^()]*:1\.[23]\), ([^,(]*, )?','',body)
        pre=f"(extreme close-up insert shot of {obj[1]}, macro detail, only hands visible, shallow depth of field, softly blurred background:1.35), "
        neg+=", face, full body, wide shot, crowd"
    elif kind=='keep':
        pre=SHOT['medium'][0] if b['char'] else ''
        if b['char']: neg+=NEG_SMALL
    else:
        pre=SHOT[kind][0]
        if kind in ('medium','close','mwide'): neg+=NEG_SMALL
    body=body.replace(WT,WT+pre,1) if WT in body else pre+body
    j=dict(o); j['place']=pl; j['char']=b['char']; j['shot']=kind
    if pl:
        desc=re.search(r'glowing tidelight technology:1\.1\), (.*?), painterly',plates[pl]['prompt']).group(1)
        bg=', '.join(desc.split(', ')[:3])
        w=0.6 if kind in ('insert','close') else 0.8
        body=body.replace(STYLE_SPLIT, f', (background: {bg}:{w}){STYLE_SPLIT}',1)
        sk='medium' if kind=='keep' else kind
        if kind=='keep' and not b['char']: j['denoise'],j['zoom']=0.6,[0.78,1.0]
        else: j['denoise'],j['zoom']=SHOT[sk][1],SHOT[sk][2]
    j['prompt']=body; j['negative']=neg
    out.append(j); stats[kind]+=1
json.dump(out,open('D:/games/celpipvocab805/prompts_v3_story_plate.json','w'),ensure_ascii=False,indent=1)
# signatures of the version that is running now (no zoom field there)
old={b['file']:sig(b) for b in base}
json.dump(old,open('D:/games/celpipvocab805/plate_sig_old.json','w'))
print(stats)
ch=collections.defaultdict(list)
for x in out: ch[re.match(r'story_(.+)_s\d+',x['file']).group(1)].append(x['shot'][0])
for k in ['p25','p2','p7','p27','bridge','p10']: print(k,''.join(ch[k]))
