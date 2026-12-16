# Day 1–3 是早期的独立页面：把 _tools/enrich.json 里这些词的近义词 / 易混淆词 / 固定词组写进页面（重复运行会替换旧数据）
import json, re
E = json.load(open('_tools/enrich.json', encoding='utf-8'))
eng = open('engine/day.js', encoding='utf-8').read()
a = eng.index('        // 近义词辨析、易混淆词、固定词组'); b = eng.index('        const noteHtml = item.celpipNote')
block = eng[a:b].replace('(item.syn', '(EX.syn').replace('item.syn', 'EX.syn').replace('item.conf', 'EX.conf').replace('item.phr', 'EX.phr')
block = block.replace('        const extraParts = [];', '        const EX = WORD_EXTRA[item.word] || {};\n        const extraParts = [];')
for f in ['celpip_clb_7_day_1_b1_16.html', 'celpip_clb_7_day_2_b1.html', 'CELPIP_CLB7_Day3.html']:
    s = open(f, encoding='utf-8').read()
    words = re.findall(r'word:\s*"([^"]+)",\s*\n\s*pos:', s)
    data = {w: E[w] for w in words if w in E}
    line = '    const WORD_EXTRA = ' + json.dumps(data, ensure_ascii=False) + ';   // 近义词 / 易混淆词 / 固定词组（_tools/enrich_day1_3.py 生成）\n'
    if 'const WORD_EXTRA = ' in s:
        s = re.sub(r'    const WORD_EXTRA = .*\n', lambda m: line, s, count=1)
    else:
        s = s.replace('    const VOCAB_DATA = [', line + '    const VOCAB_DATA = [', 1)
        s = s.replace('    window.playItem = ', '    window.sayText = function (btnEl) { speakReliable(btnEl.getAttribute("data-say"), "en", btnEl); };\n\n    window.playItem = ', 1)
        s = s.replace('        const noteHtml = item.celpipNote', block + '        const noteHtml = item.celpipNote', 1)
        old = """              '<span class="text-xs font-semibold text-slate-400 mr-1">相关词：</span>' + relatedHtml +
            '</div>' +"""
        assert old in s, f
        s = s.replace(old, old + "\n            extraHtml +", 1)
    open(f, 'w', encoding='utf-8').write(s)
    print(f, len(data), '/', len(words))
