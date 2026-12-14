import sys
from build import vocab_words, P
for cid in sys.argv[1:]:
    own,mi,nw=vocab_words(cid)
    print(f"== {cid} shots={P[cid]['shots']}\n 805: {', '.join(own+mi)}\n NEW: {', '.join(nw)}")
