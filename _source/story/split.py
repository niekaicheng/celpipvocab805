import re
ABBR='Mr|Mrs|Ms|Dr|Prof|Sr|Jr|St|Mt|vs|etc|Inc|Ltd|Co|Corp|No|Fig|Vol|Capt|Col|Gen|Gov|Rev|Hon|Pres|Rep|Sen|Sgt|Lt|Maj|Dept|Est|Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sep|Sept|Oct|Nov|Dec'
DOT=''
def split(text):
    m=re.sub(r'\b(?:[A-Za-z]{1,2}\.){2,}',lambda x:x.group(0).replace('.',DOT),text)
    m=re.sub(r'\b('+ABBR+r')\.',lambda x:x.group(1)+DOT,m,flags=re.I)
    m=re.sub(r'\b([A-Z])\.(?=\s+[A-Z])',lambda x:x.group(1)+DOT,m)
    m=re.sub(r'(\d)\.(\d)',lambda x:x.group(1)+DOT+x.group(2),m)
    raw=re.findall(r'[^.!?]+[.!?]+["\'”’)]*|.+$',m) or [m]
    return [r.replace(DOT,'.') for r in raw if r.strip()]
