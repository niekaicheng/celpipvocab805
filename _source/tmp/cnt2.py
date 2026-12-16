# Count, for each word, how many tests it appears in, using only its own inflections
# (plural, past, -ing, irregular forms), not related words such as provide for provision.
import json, re, sys
IRREG = {'undergo': ['underwent', 'undergone', 'undergoes'], 'foresee': ['foresaw', 'foreseen', 'foresees'], 'slide': ['slid'],
         'outgrow': ['outgrew', 'outgrown'], 'overhear': ['overheard'], 'cactus': ['cacti', 'cactuses'], 'maritime': ['maritimes'],
         'resume': ['résumé', 'résumés'], 'shone': ['shine', 'shines', 'shining'], 'spat': ['spit', 'spits', 'spitting'],
         'clung': ['cling', 'clings', 'clinging'], 'knelt': ['kneel', 'kneels', 'kneeling', 'kneeled'], 'sulphur': ['sulphuric', 'sulfur', 'sulfuric'],
         'contaminate': ['contaminant', 'contaminants'], 'doubtful': ['doubtfulness'], 'wed': ['wedded', 'wedding'], 'bet': ['bets', 'betting'],
         'abide': ['abode'], 'deal': ['dealt'], 'seek': ['sought'], 'bear': ['bore', 'borne'], 'swear': ['swore', 'sworn'], 'tear': ['tore', 'torn'],
         'shake': ['shook', 'shaken'], 'freeze': ['froze', 'frozen'], 'steal': ['stole', 'stolen'], 'bend': ['bent'], 'lend': ['lent'], 'flee': ['fled']}
def inflect(w):
    if ' ' in w or '-' in w: return [w]
    f = {w}
    vowels = 'aeiou'
    if w.endswith('y') and len(w) > 2 and w[-2] not in vowels:
        b = w[:-1]; f |= {b + 'ies', b + 'ied', w + 'ing'}
    elif w.endswith('e'):
        f |= {w + 's', w + 'd', w[:-1] + 'ing'}
    else:
        f.add(w + ('es' if re.search(r'(s|x|z|ch|sh)$', w) else 's'))
        cvc = re.search(r'[^aeiou][aeiou][bdgmnprt]$', w)
        if cvc and len(w) <= 4:      # short words double: rid -> ridding, bet -> betting
            f |= {w + w[-1] + 'ed', w + w[-1] + 'ing'}
        else:
            f |= {w + 'ed', w + 'ing'}
            if cvc: f |= {w + w[-1] + 'ed', w + w[-1] + 'ing'}
    f |= set(IRREG.get(w, []))
    return sorted(f, key=len, reverse=True)
def count(words, texts):
    res = {}
    for k in words:
        rx = re.compile(r'\b(' + '|'.join(re.escape(x) for x in inflect(k.lower())) + r')\b', re.I)
        res[k] = {t: len(rx.findall(x)) for t, x in texts.items() if rx.search(x)}
    return res
if __name__ == '__main__':
    words = list(dict.fromkeys(w['word'] for f in sys.argv[1].split(',') for w in json.load(open(f))))
    exec(open(sys.argv[2]).read())
    json.dump(count(words, TEXTS), open(sys.argv[3], 'w'), ensure_ascii=False)
    print('done', len(words))
