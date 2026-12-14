import asyncio, re
from playwright.async_api import async_playwright
s=open('v3new.html',encoding='utf-8').read()
a=s.index('      let VOCAB_RES = null;'); b=s.index('      async function buildMp4(')
vr=s[a:b]
c=s.index('        function wrapTok('); d=s.index('        function drawRun(')
wt=s[c:d]
harness = vr + """
window.__test = function(text){
  const W=1280,H=720; const cv=document.createElement('canvas'); cv.width=W; cv.height=H; document.body.appendChild(cv);
  const g=cv.getContext('2d'); const SERIF='Georgia, serif'; const j={hi:true};
  g.fillStyle='#333'; g.fillRect(0,0,W,H);
""" + wt + """
  const sg={item:{display:text}}; layoutCaption(sg);
  const lh=sg.size*1.38, boxH=sg.lines.length*lh+56;
  g.fillStyle='rgba(0,0,0,0.8)'; g.fillRect(0,H-boxH-90,W,boxH+90);
  g.font=`${sg.size}px ${SERIF}`; g.textBaseline='alphabetic'; g.shadowColor='rgba(0,0,0,0.8)'; g.shadowBlur=8; g.fillStyle='#fff';
  const y0=H-boxH+28+sg.size;
  sg.lines.forEach((l,i)=>drawCaptionLine(l,W/2,y0+i*lh,sg.hi||[],sg.size));
  return {hi: sg.hi.map(r=>text.slice(r.s,r.e)), lines: sg.lines.map(l=>l.str)};
};
"""
async def main():
  async with async_playwright() as p:
    br=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=await br.new_page(viewport={'width':1280,'height':720})
    await pg.goto('file://D:/games/celpipvocab805/_source/story/v3new.html', wait_until='domcontentloaded')
    await pg.wait_for_timeout(1500)
    await pg.evaluate("() => { document.body.innerHTML=''; document.body.style.margin='0'; }")
    await pg.add_script_tag(content=harness)
    # pick a sentence with a multiword vocab
    txt = await pg.evaluate("""() => { const multi=[]; PASSAGES.forEach(p=>p.vocab.forEach(v=>{ if(/\\s/.test(v.word)) multi.push(v.word.toLowerCase())}));
      let best='',bn=0; for (const p of PASSAGES) for (const para of p.paragraphs) for (const s of splitIntoSentences(para)) { const t=s.trim(); if (t.length>260) continue; const n=vocabRanges(t).length + (multi.some(w=>t.toLowerCase().includes(w))?2:0); if(n>bn){bn=n;best=t;} } return best; }""")
    r = await pg.evaluate("(t)=>__test(t)", txt)
    print(txt); print(r)
    await pg.screenshot(path='cap2.png'); print(await pg.evaluate('() => { const u=new Set(); PASSAGES.forEach(p=>p.vocab.forEach(v=>u.add(v.word.toLowerCase()))); return u.size }'))
    await br.close()
asyncio.run(main())
