import json, re, spacy
from wordfreq import top_n_list, zipf_frequency
nlp = spacy.load('en_core_web_sm', disable=['parser','ner'])
words = [w for w in top_n_list('en', 60000) if re.fullmatch(r"[a-z][a-z'-]*[a-z]|[a-z]", w)]
rank = {}
for i, doc in enumerate(nlp.pipe(words, batch_size=2000)):
    if len(doc) != 1: continue
    lem = doc[0].lemma_.lower()
    if not re.fullmatch(r"[a-z][a-z'-]*", lem): continue
    rank.setdefault(lem, len(rank) + 1)
json.dump(rank, open('lemma_rank.json', 'w'))
print(len(words), len(rank), list(rank)[:30])
