import json,re,sys
W=json.load(open(sys.argv[1]))
def count(texts):  # texts: {test: text}
    res={}
    for w in W:
        rx=re.compile(r'\b('+'|'.join(re.escape(f) for f in sorted(w['forms'],key=len,reverse=True))+r')\b',re.I)
        res[w['word']]={t:len(rx.findall(x)) for t,x in texts.items() if rx.search(x)}
    return res
if __name__=='__main__':
    exec(open(sys.argv[2]).read())  # defines TEXTS
    json.dump(count(TEXTS),open(sys.argv[3],'w'),ensure_ascii=False)
    print('done')
