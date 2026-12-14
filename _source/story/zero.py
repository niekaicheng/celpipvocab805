import sys,re
from build import parse, vocab_words, hits, P
ages=re.compile(r"\b(twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety)(-\w+)?\b|\bin (his|her) (twenties|thirties|forties|fifties|sixties)\b",re.I)
for cid in sys.argv[1:]:
    own,mi,nw=vocab_words(cid); W=own+mi+nw
    print(f"#### {cid}")
    n=0
    for k,para in enumerate(parse(cid)):
        for e,z,s in para:
            n+=1
            h=sum(1 for w in W if hits(e,w))
            if h==0 or ages.search(e):
                print(f"{'K' if s else '-'}{h} {e}")
