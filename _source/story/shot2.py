import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    pg = await b.new_page(viewport={'width':1300,'height':1000})
    await pg.add_init_script("try{localStorage.setItem('v3_maple_jr_lock','0');localStorage.setItem('maple_pic_mode','0')}catch(e){}")
    await pg.goto('file://D:/games/celpipvocab805/_source/story/v3_out.html', wait_until='domcontentloaded')
    await pg.wait_for_timeout(2500)
    await pg.evaluate("()=>{ try{closeJourney()}catch(e){}; if(typeof picMode!=='undefined' && picMode) togglePicMode(); selectPassage('p25'); }")
    await pg.wait_for_timeout(800)
    el = await pg.query_selector('#reading-box')
    await el.screenshot(path='D:/games/celpipvocab805/_source/story/rb.png')
    cards = await pg.query_selector_all('.serif.text-xl')
    for c in cards:
      t = await c.text_content()
      if t.strip()=='landlord':
        await c.scroll_into_view_if_needed(); break
    await pg.wait_for_timeout(300)
    await pg.screenshot(path='D:/games/celpipvocab805/_source/story/cards.png')
    await b.close()
asyncio.run(main())
