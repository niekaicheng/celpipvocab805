import asyncio, json, sys
from playwright.async_api import async_playwright
async def main(fn):
  async with async_playwright() as p:
    b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    pg = await b.new_page(viewport={'width':1300,'height':900})
    errs=[]
    pg.on('pageerror', lambda e: errs.append(str(e)))
    await pg.add_init_script("try{localStorage.setItem('v3_maple_jr_lock','0')}catch(e){}")
    await pg.goto('file://'+fn, wait_until='domcontentloaded')
    await pg.wait_for_timeout(2500)
    res = await pg.evaluate("""async () => {
      const out=[];
      for (const p of PASSAGES) {
        selectPassage(p.id);
        await new Promise(r=>setTimeout(r,30));
        const spans=[...document.querySelectorAll('#reading-box .sentence-span')];
        const nZh=p.zhs.reduce((a,z)=>a+z.length,0);
        const hl=new Set([...document.querySelectorAll('#reading-box .vocab-highlight')].map(e=>e.textContent.toLowerCase()));
        const missing=p.vocab.map(v=>v.word).filter(w=>![...hl].some(h=>h===w.toLowerCase()));
        missingImages.clear(); const imgs=p.shots.map(k=>getSentenceImageSrc(k-1));
        const wantImgs=p.shotImg.map(k=>`image2/story_${p.img}_s${k}.jpg`);
        out.push({id:p.id,sents:spans.length,nZh,missing,imgOK: p.img? JSON.stringify(imgs)===JSON.stringify(wantImgs):'noimg', extra: document.querySelectorAll('#reading-box .vocab-extra').length});
      }
      return out;}""")
    bad=0
    for r in res:
      flag = r['sents']!=r['nZh'] or r['missing'] or r['imgOK'] is False
      bad+=bool(flag)
      if flag: print('BAD',r)
    print('chapters',len(res),'bad',bad,'errors',errs[:5])
    print(res[1])
    # screenshot one chapter with vocab cards
    await pg.evaluate("selectPassage('p25')"); await pg.wait_for_timeout(500)
    await pg.screenshot(path='D:/games/celpipvocab805/_source/story/shot_p25.png', full_page=False)
    await b.close()
asyncio.run(main(sys.argv[1]))
