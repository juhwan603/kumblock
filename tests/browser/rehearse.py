import asyncio,pathlib,os,time
from playwright.async_api import async_playwright
MOCK=open(pathlib.Path(__file__).resolve().parent/'capture.py').read().split('MOCK=r"""')[1].split('"""')[0]
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(**({'executable_path':os.environ['CHROME']} if os.environ.get('CHROME') else {}),args=['--no-sandbox'])
    pg=await b.new_page(viewport={'width':1440,'height':900})
    await pg.add_init_script(MOCK);errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto((pathlib.Path(__file__).resolve().parent.parent.parent/'index.html').as_uri());await pg.wait_for_timeout(600)
    T=time.time();log=lambda s:print(f'{time.time()-T:5.1f}s',s)
    # 1 new game via home button
    await pg.click('[data-act=go][data-v=new]') if await pg.query_selector('[data-act=go][data-v=new]') else await pg.click('.newCard, [data-act=newG]')
    await pg.click('[data-act=wPick][data-v=adventure]');await pg.click('[data-act=wStart]');await pg.wait_for_timeout(300);log('1 created: '+await pg.inner_text('h1, .ttl, h2'))
    # 2 play
    await pg.click('#bPlay');await pg.keyboard.down('ArrowRight');await pg.wait_for_timeout(1500);await pg.keyboard.press('Space');await pg.wait_for_timeout(800);await pg.keyboard.up('ArrowRight');await pg.click('#bPlay');log('2 played')
    # 3 AI
    await pg.click('[data-act=mode][data-v=ai]');await pg.fill('#aiIn','슬라임에 닿으면 화면이 흔들리게 해 줘');await pg.click('[data-act=aiSend]');await pg.wait_for_timeout(300)
    g=pg.get_by_role('button',name='네, 함께 있어요')
    if await g.count(): await g.click();await pg.wait_for_timeout(200)
    if await pg.query_selector('[data-act=aiSend]:not([disabled])'): await pg.click('[data-act=aiSend]')
    await pg.wait_for_selector('[data-act=pOk]',timeout=10000);n=await pg.locator('.blk.isNew, .newB, [class*=new]').count();log(f'3 proposal shown, new-marked elements {n}')
    await pg.click('[data-act=pOk]');await pg.wait_for_timeout(300);log('3 accepted; view='+await pg.inner_text('.modes [aria-pressed=true]'))
    # 4 change jump number
    await pg.click('[data-act=mode][data-v=blk]');await pg.wait_for_timeout(200)
    inp=pg.locator('input[value="16"]').first;await inp.fill('22');await inp.dispatch_event('change');await pg.wait_for_timeout(200)
    log('4 jump inputs now: '+str(await pg.locator('input[value="22"]').count()))
    # 5 map coins
    await pg.click('[data-act=mode][data-v=deco]');await pg.click('[data-act=deco][data-v=map]');await pg.click('[data-act=mapEdit][data-i="0"]');await pg.wait_for_timeout(300)
    await pg.click('#mpTools [data-mt=c]');box=await pg.locator('#mpC').bounding_box()
    await pg.mouse.move(box['x']+3*30+15,box['y']+2*30+15);await pg.mouse.down();await pg.mouse.move(box['x']+10*30+15,box['y']+2*30+15,steps=8);await pg.mouse.up()
    await pg.click('#mpOk');await pg.wait_for_timeout(300)
    import json
    st=json.loads(await pg.evaluate("localStorage.getItem('vibe-station-blocks-v1')"));pr=[x for x in st['projects'] if x['id']==st['cur']][0]['prog']
    m=pr['maps'][0];row=m['t'][2*m['w']:3*m['w']];log('5 map row2: '+row[:14])
    h=[s for s in pr['sprites'] if s['id']=='hero'][0];log('jump values: '+str([a['n'] for sc in h['scripts'] for a in sc['acts'] if a['t']=='jump']))
    log('shake blocks: '+str(sum(1 for sc in h['scripts'] for a in sc['acts'] if a['t']=='shake')))
    await pg.click('[data-act=mode][data-v=play]');await pg.click('#bPlay');await pg.wait_for_timeout(500);log('replay ok');print('errors',errs)
    await b.close()
asyncio.run(main())
