import asyncio, sys
from playwright.async_api import async_playwright
FAKE = """
(() => {
  class U { constructor(t){this.text=t;} }
  window.SpeechSynthesisUtterance = U;
  let cur=null, q=[];
  const fire=(u,ev)=>{ try{ u && u[ev] && u[ev]({name:'word',charIndex:0,error:'interrupted'}) }catch(e){console.log('ERR',e)} };
  const ss = {
    speaking:false,
    getVoices(){return []},
    speak(u){ window.__log.push('speak:'+u.text.slice(0,30)); cur=u; setTimeout(()=>{ if(cur===u){ cur=null; fire(u,'onend'); } }, 400); },
    cancel(){ window.__log.push('cancel'); const u=cur; cur=null; if(u) setTimeout(()=>fire(u,'onend'),30); },
    pause(){}, resume(){}, addEventListener(){}, onvoiceschanged:null
  };
  Object.defineProperty(window,'speechSynthesis',{value:ss,configurable:true});
  window.__log=[];
  try{ localStorage.setItem('maple_journey_lock','0'); }catch(e){}
})();
"""
async def main(fname):
  async with async_playwright() as p:
    b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    pg = await b.new_page()
    pg.on('console', lambda m: print('CONSOLE', m.text) if 'rror' in m.text else None)
    pg.on('pageerror', lambda e: print('PAGEERR', e))
    await pg.add_init_script(FAKE)
    await pg.goto('file://D:/games/celpipvocab805/_source/story/'+fname, wait_until='domcontentloaded')
    await pg.wait_for_timeout(1500)
    st = lambda: pg.evaluate("() => ({status: fullReadState.status, cur: fullReadState.currentIdx, picIdx, pc: picCurrent(), active: (document.querySelector('.sentence-span.sentence-active')||{}).dataset?.sentIdx, cap: (document.getElementById('pic-count')||{}).textContent, prog:(document.getElementById('sent-progress')||{}).textContent, tab: state.activeTab, pic: typeof picMode!=='undefined'?picMode:null, jr: (document.getElementById('journey-modal')||{className:''}).className.includes('hidden')})")
    print('init', await st())
    # close journey if open
    await pg.evaluate("() => { try{ closeJourney() }catch(e){} }")
    # find sentence with vocab, idx>=4
    idx = await pg.evaluate("() => { const s=[...document.querySelectorAll('#reading-box .sentence-span')].find(s=>+s.dataset.sentIdx>=4 && s.querySelector('.vocab-highlight')); return s? +s.dataset.sentIdx : -1 }")
    print('target sent', idx)
    sel = f'#reading-box .sentence-span[data-sent-idx="{idx}"]'
    if sys.argv[2]=='nopic':
      await pg.evaluate("() => { if(picMode) togglePicMode(); }")
      await pg.wait_for_timeout(300)
      for lab,js in [('idle-vocab',None),('idle-plain','plain'),('play-vocab','play'),('play-plain','playplain')]:
        if js in ('play','playplain'):
          await pg.evaluate(f"() => jumpToSentence({idx})"); await pg.wait_for_timeout(100)
        target = sel+(' .word-span:not(.vocab-highlight)' if js in ('plain','playplain') else ' .vocab-highlight')
        await pg.evaluate(f"() => document.querySelector('{target}').click()")
        await pg.wait_for_timeout(900)
        print(lab, await st())
      print('\n'.join((await pg.evaluate("() => window.__log"))[-15:]))
      await b.close(); return
    await pg.evaluate(f"() => picGoTo({idx})")
    print('A picGoTo', await st())
    print('caption html', (await pg.evaluate("() => document.getElementById('pic-text').innerHTML"))[:300])
    await pg.click('#pic-text .vocab-highlight')
    await pg.wait_for_timeout(800)
    print('A after caption vocab click (idle)', await st())
    await pg.click('#pic-text .word-span:not(.vocab-highlight)')
    await pg.wait_for_timeout(800)
    print('A2 after caption plain click (idle)', await st())
    await pg.evaluate(f"() => jumpToSentence({idx})")
    await pg.wait_for_timeout(100)
    print('B playing', await st())
    await pg.click('#pic-text .vocab-highlight')
    await pg.wait_for_timeout(800)
    print('B after caption vocab click (playing)', await st())
    await pg.click('#pic-text .word-span:not(.vocab-highlight)')
    await pg.wait_for_timeout(800)
    print('B2 after caption plain click', await st())
    print('\n'.join((await pg.evaluate("() => window.__log"))[-15:]))
    await b.close()
asyncio.run(main(sys.argv[1]))
