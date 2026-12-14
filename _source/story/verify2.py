import asyncio, json
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    pg = await b.new_page()
    await pg.add_init_script("try{localStorage.setItem('v3_maple_jr_lock','0')}catch(e){}")
    await pg.goto('file://D:/games/celpipvocab805/_source/story/device_check.html', wait_until='domcontentloaded')
    await pg.wait_for_timeout(2500)
    r = await pg.evaluate("""async () => {
      let total=0, hit=0, miss=[], src={'805':[0,0],'159':[0,0],'540':[0,0]};
      for (const p of PASSAGES) {
        selectPassage(p.id); await new Promise(r=>setTimeout(r,20));
        const hl=new Set([...document.querySelectorAll('#reading-box .vocab-highlight')].map(e=>e.textContent.toLowerCase()));
        for (const v of p.vocab) {
          const k=v.src||'805'; total++; src[k][0]++;
          if (hl.has(v.word.toLowerCase())) { hit++; src[k][1]++; } else miss.push(p.id+':'+v.word);
        }
      }
      const uniq=new Set(PASSAGES.flatMap(p=>p.vocab.map(v=>v.word.toLowerCase()))).size;
      return {total, hit, uniq, src, miss};
    }""")
    print(json.dumps(r, ensure_ascii=False))
    await b.close()
asyncio.run(main())
