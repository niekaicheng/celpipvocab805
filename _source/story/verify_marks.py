import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox','--allow-file-access-from-files'])
    ctx = await b.new_context(viewport={'width':1300,'height':900})
    errs=[]
    v = await ctx.new_page(); v.on('pageerror', lambda e: errs.append('V '+str(e)))
    await v.goto('file:///tmp/vt/vocab_index.html'); await v.wait_for_timeout(800)
    cards = v.locator('.card')
    await cards.nth(0).locator('.bk').click()
    await cards.nth(1).locator('.bu').click()
    await cards.nth(2).hover(); await v.keyboard.press('2')
    await cards.nth(2).locator('.bu').click()   # toggle off
    await cards.nth(3).hover(); await v.keyboard.press('1')
    print('stat:', await v.locator('#stat').inner_text())
    print('ls:', await v.evaluate("[localStorage.getItem('v3_celpip_reading_mastered_v1'), localStorage.getItem('v3_celpip_reading_unknown_v1')]"))
    await v.locator('#stat .chip[data-st="u"]').click(); await v.wait_for_timeout(200)
    print('filter 不会 ->', await v.locator('#count').inner_text(), await v.locator('.card .word').all_inner_texts())
    await v.locator('#stat .chip[data-st="nu"]').click(); print('还没掌握 ->', await v.locator('#count').inner_text())
    await v.locator('#cover').click(); await v.screenshot(path='D:/games/celpipvocab805/_source/story/shot_vidx.png')
    # story page, prologue
    s = await ctx.new_page(); s.on('pageerror', lambda e: errs.append('S '+str(e)))
    await s.add_init_script("try{localStorage.setItem('v3_maple_jr_lock','0')}catch(e){}")
    await s.goto('file:///tmp/vt/index.html#prologue'); await s.wait_for_timeout(2500)
    await s.evaluate("selectPassage('prologue')"); await s.wait_for_timeout(300)
    info = await s.evaluate("""() => [...document.querySelectorAll('.vocab-card')].slice(0,5).map(c => c.dataset.vw + ' ' + (c.className.includes('rose')?'不会':c.className.includes('emerald')?'会':'-'))""")
    print('story cards:', info, await s.locator('#progress-text').inner_text())
    # mark unknown in story -> vocab page updates via storage event
    await s.evaluate("toggleUnknown('prologue:tram')"); await s.wait_for_timeout(300)
    await v.locator('#stat .chip[data-st=""]').click(); await v.wait_for_timeout(300)
    print('vocab stat after story mark:', await v.locator('#stat').inner_text())
    await s.screenshot(path='D:/games/celpipvocab805/_source/story/shot_story_marks.png')
    print('errors', errs)
    await b.close()
asyncio.run(main())
