import json, re, subprocess, sys
src, dst = sys.argv[1], sys.argv[2]
s = open(src, encoding='utf-8').read()
P = json.load(open('D:/games/celpipvocab805/_source/story/passages_new.json'))

def rep(old, new, count=1):
    global s
    n = s.count(old)
    assert n == count, (n, old[:90])
    s = s.replace(old, new)

# 1) PASSAGES literal
a = s.index('const PASSAGES = [')
m = re.compile(r'\n\s*\];').search(s, a)
while True:
    js = 'module.exports = ' + s[a + len('const PASSAGES = '):m.end()]
    open('D:/games/celpipvocab805/_source/tmp/pp.js', 'w').write(js)
    if subprocess.run(['node', '-e', 'require("/tmp/pp.js")'], capture_output=True).returncode == 0:
        break
    m = re.compile(r'\n\s*\];').search(s, m.end())
s = s[:a] + 'const PASSAGES = ' + json.dumps(P, ensure_ascii=False, indent=2) + ';' + s[m.end():]

# 2) key-sentence images: new sentence numbers map to the original image files
rep("    function getSentenceImageSrc(sentIdx) {",
    "    // 句子精简后关键句编号变了：shots 是新编号，shotImg 是对应的原图片编号\n"
    "    function shotFile(p, k) {\n"
    "      if (!p || !p.shotImg || !p.shots) return k;\n"
    "      const i = p.shots.indexOf(k);\n"
    "      return i >= 0 ? p.shotImg[i] : k;\n"
    "    }\n"
    "    function getSentenceImageSrc(sentIdx) {")
rep("const src = `image2/story_${p.img}_s${k}.jpg`;", "const src = `image2/story_${p.img}_s${shotFile(p, k)}.jpg`;")
rep('<img src="image2/story_${p.img}_s${i + 1}.jpg"', '<img src="image2/story_${p.img}_s${shotFile(p, i + 1)}.jpg"')

# 3) words from the 159 / 540 lists: dotted underline in the text, source tag on the card
rep("matches.push({ start: m.index, end: m.index + m[0].length, text: m[0], meaning: v.meaning });",
    "matches.push({ start: m.index, end: m.index + m[0].length, text: m[0], meaning: v.meaning, src: v.src });")
rep('sentHTML += `<span class="vocab-highlight word-span" data-start',
    'sentHTML += `<span class="vocab-highlight word-span${m.src ? \' vocab-extra\' : \'\'}" data-start')
rep("    .vocab-highlight { background-color: #e7f0ec !important; color: #115e59 !important; border-bottom-color: #5eae9f !important; }",
    "    .vocab-highlight { background-color: #e7f0ec !important; color: #115e59 !important; border-bottom-color: #5eae9f !important; }\n"
    "    .vocab-highlight.vocab-extra { border-bottom-style: dotted !important; }")
rep('<div class="serif text-xl leading-tight text-stone-900 truncate">${v.word}</div>',
    '<div class="serif text-xl leading-tight text-stone-900 truncate">${v.word}</div>'
    '${v.src ? `<span class="inline-block mt-0.5 px-1.5 py-0.5 rounded bg-sky-50 text-sky-700 text-[10px] font-semibold tracking-wide">${v.src === \'159\' ? \'CLB7 · 159\' : \'PDF · 540\'}</span>` : \'\'}')

# 4) header label
rep('City of Tidelight · CELPIP 805</span>', 'City of Tidelight · CELPIP 805 + 683</span>')
open(dst, 'w', encoding='utf-8').write(s)
print('ok', len(s))
