import json,re,collections,sys
sys.path.insert(0,'D:/games/celpipvocab805/_source/story')
from rooms import assign
rows={r['file']:r for r in json.load(open('rows3.json'))}
REMAP={'villa':'villa_porch','ledger':'ledger_newsroom','yacht':'yacht_deck','grace_store':'grace_interior'}
OVR={'downhill_s22':'saltline_interior','downhill_s28':'saltline_interior','downhill_s33':'saltline_interior','downhill_s36':'saltline_interior',
     'p12_s8':'hollis_study','p12_s13':'hollis_study','p12_s16':'hollis_study','p20_s1':'villa_kitchen','p20_s3':'villa_kitchen',
     'p10_s1':'bayline_office','p2_s42':'yacht_deck','p25_s13':'villa','p25_s37':'villa_porch','p15_s42':'villa_kitchen','p2_s1':'bayline_office'}
story=json.load(open('D:/games/celpipvocab805/prompts_v3_story.json'))
plates={x['file'].split('/')[1].rsplit('_',1)[0]:x for x in json.load(open('D:/games/celpipvocab805/prompts_v3_places.json'))}
CHAR=r'\([^()]*(man|woman|boy|girl|admiral)[^()]*:1\.[23]\)|\bthe (narrator|old|woman|man|burly|thin|shopkeeper|editor|scientist|dean|nurse|doctor|detective|handsome|executive|young|small|heavy|tall|broad|athletic|senior|sturdy|polished|big|ranger|mayor|regulator|receptionist|contractor|councillor)\b|\b(a|an) (sturdy|frail|thin|heavy|tall|broad|small|young|old|burly|sharp-faced|athletic|polished|big|slick|smooth|handsome) [a-z -]*(man|woman|engineer|councillor|fisherman|lawyer|doctor|detective|shopkeeper)|engineers?\b|guests|children|workers|receptionist|councillors|volunteers|neighbours|people'
items=[]
for it in story:
    k=it['file'][6:-4]; pl=OVR.get(k, rows[it['file']]['place']); pl=REMAP.get(pl,pl)
    items.append(dict(file=it['file'],place=pl,prompt0=it['prompt'],ch=re.match(r'story_(.+)_s\d+',it['file']).group(1)))
A=assign(items)
WT="(modern day 2020s coastal city with glowing tidelight technology:1.1), "
FRAME="(medium shot, characters large in the foreground, waist-up, filling most of the frame, expressive faces:1.3), "
NEGC=", tiny figures, distant figures, small people, extreme wide shot, empty room"
out=[]
for it in story:
    pl=A[it['file']]; body=it['prompt']
    ch=bool(re.search(CHAR,body)) and not re.search(r'close-up|closeup',body)
    j=dict(it); j['place']=pl; j['char']=ch
    if ch:
        body=body.replace(WT,WT+FRAME,1) if WT in body else FRAME+body
        j['negative']=it['negative']+NEGC
    if pl:
        desc=re.search(r'glowing tidelight technology:1\.1\), (.*?), painterly',plates[pl]['prompt']).group(1)
        bg=', '.join(desc.split(', ')[:3])
        body=body.replace(', painterly concept art', f', (background: {bg}:0.8), painterly concept art',1)
        j['denoise']=0.82 if ch else 0.6
    j['prompt']=body; out.append(j)
json.dump(out,open('D:/games/celpipvocab805/prompts_v3_story_plate.json','w'),ensure_ascii=False,indent=1)
c=collections.Counter(x['place'] for x in out); print(len(c), c[None], c['patel_lab'], c['villa_parlour'], sum(x['char'] for x in out))
