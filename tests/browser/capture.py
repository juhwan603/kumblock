import asyncio,pathlib,os,json
from playwright.async_api import async_playwright
HERE=pathlib.Path(__file__).resolve().parent
URL=(HERE.parent.parent/'index.html').as_uri()
OUT=HERE/'out';OUT.mkdir(exist_ok=True)
MOCK=r"""
(()=>{const sample=async()=>({text:''});
sample.json=async(p,o)=>{await new Promise(r=>setTimeout(r,500));
 if(/힌트/.test(p)&&!/## 지금 게임[\s\S]*program/.test(p)&&window.__mode==='hint')return {steps:['무대를 골라요','‘점수가 □점이 되면’ 블록을 끌어와 30으로 바꿔요','그 아래에 ‘이겼다!’ 블록을 끼워요'],blocks:['scoreIs','win'],sprite:'stage'};
 const m=p.match(/## 지금 게임\n(.*)\n/);const g=JSON.parse(m[1]);
 const h=g.sprites.find(s=>s.id==='hero');
 h.scripts.forEach(sc=>{if(sc.ev&&sc.ev.t==='touch'&&sc.ev.target==='slime'){sc.acts.push({t:'shake'},{t:'fx',fx:'boom'})}});
 h.scripts.push({ev:{t:'scoreIs',n:20},acts:[{t:'fx',fx:'confetti'},{t:'say',text:'코인 부자다!',sec:2}]});
 return {explain:'슬라임에 닿으면 화면이 흔들리고 펑 터지게 했어요. 점수가 20점이 되면 꽃가루가 나오고 주인공이 말해요.',program:g}};
window.claude={use:async n=>n==='sample'?sample:null};})();
"""
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(**({'executable_path':os.environ['CHROME']} if os.environ.get('CHROME') else {}),args=['--no-sandbox'])
    pg=await b.new_page(viewport={'width':1440,'height':900},device_scale_factor=2)
    await pg.add_init_script(MOCK)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto(URL);await pg.wait_for_timeout(900)
    await pg.screenshot(path=str(OUT/'s_home.png'))
    await pg.evaluate("location.hash='new'");await pg.wait_for_timeout(400)
    await pg.screenshot(path=str(OUT/'s_new.png'))
    await pg.click('[data-act=wPick][data-v=adventure]');await pg.wait_for_timeout(300)
    await pg.screenshot(path=str(OUT/'s_new2.png'))
    await pg.click('[data-act=wStart]');await pg.wait_for_timeout(600)
    await pg.screenshot(path=str(OUT/'s_play_ready.png'))
    await pg.click('#bPlay');await pg.wait_for_timeout(1500)
    await pg.keyboard.down('ArrowRight');await pg.wait_for_timeout(900);await pg.keyboard.press('Space');await pg.wait_for_timeout(250)
    await pg.locator('#stageBox').screenshot(path=str(OUT/'s_stage_action.png'))
    await pg.wait_for_timeout(500);await pg.keyboard.up('ArrowRight')
    await pg.screenshot(path=str(OUT/'s_play.png'))
    await pg.click('#bPlay')
    await pg.click('[data-act=mode][data-v=blk]');await pg.wait_for_timeout(400)
    await pg.screenshot(path=str(OUT/'s_blk.png'))
    # AI proposal
    await pg.click('[data-act=mode][data-v=ai]');await pg.wait_for_timeout(300)
    await pg.screenshot(path=str(OUT/'s_ai.png'))
    await pg.fill('#aiIn','슬라임에 닿으면 화면이 흔들리게 해 줘. 점수 20점이면 축하해 줘!')
    await pg.click('[data-act=aiSend]');await pg.wait_for_timeout(300)
    await pg.screenshot(path=str(OUT/'s_guard.png'))
    await pg.get_by_role('button',name='네, 함께 있어요').click();await pg.wait_for_timeout(200)
    if await pg.query_selector('[data-act=aiSend]:not([disabled])'): await pg.click('[data-act=aiSend]')
    await pg.wait_for_timeout(250)
    await pg.screenshot(path=str(OUT/'s_ai_busy.png'))
    await pg.wait_for_timeout(1200)
    await pg.screenshot(path=str(OUT/'s_ai_prop.png'),full_page=True)
    await pg.click('[data-act=pOk]');await pg.wait_for_timeout(400)
    # hint
    await pg.evaluate("window.__mode='hint'")
    await pg.click('[data-act=mode][data-v=ai]');await pg.wait_for_timeout(300)
    await pg.click('[data-act=aiMode][data-v=hint]');await pg.wait_for_timeout(200)
    await pg.fill('#aiIn','점수 30점이면 이기게 하고 싶어');await pg.click('[data-act=aiSend]');await pg.wait_for_timeout(1300)
    await pg.screenshot(path=str(OUT/'s_hint.png'))
    # drawing
    await pg.click('[data-act=mode][data-v=deco]');await pg.wait_for_timeout(300)
    await pg.screenshot(path=str(OUT/'s_deco.png'))
    await pg.click('[data-act=selS][data-sid=hero]');await pg.wait_for_timeout(200)
    await pg.click('[data-act=draw]');await pg.wait_for_timeout(400)
    await pg.screenshot(path=str(OUT/'s_draw.png'))
    # sound + tune
    await pg.click('#drNo') if await pg.query_selector('#drNo') else await pg.keyboard.press('Escape')
    await pg.wait_for_timeout(300)
    await pg.click('[data-act=deco][data-v=sound]');await pg.wait_for_timeout(300)
    await pg.screenshot(path=str(OUT/'s_sound.png'))
    await pg.click('[data-act=tuneEdit]');await pg.wait_for_timeout(400)
    await pg.screenshot(path=str(OUT/'s_tune.png'))
    await pg.keyboard.press('Escape');await pg.wait_for_timeout(300)
    await pg.click('[data-act=sfxNew]');await pg.wait_for_timeout(400)
    await pg.screenshot(path=str(OUT/'s_sfx.png'))
    await pg.keyboard.press('Escape');await pg.wait_for_timeout(300)
    await pg.click('[data-act=deco][data-v=map]');await pg.wait_for_timeout(300)
    await pg.screenshot(path=str(OUT/'s_map.png'))
    await pg.click('[data-act=mapEdit][data-i="0"]');await pg.wait_for_timeout(400)
    await pg.screenshot(path=str(OUT/'s_mapdlg.png'))
    await pg.keyboard.press('Escape');await pg.wait_for_timeout(300)
    # boss template action
    await pg.evaluate("location.hash='new'");await pg.wait_for_timeout(300)
    if await pg.query_selector('[data-act=wBack]'): await pg.click('[data-act=wBack]');await pg.wait_for_timeout(200)
    await pg.screenshot(path=str(OUT/'dbg.png'))
    await pg.click('[data-act=wMore]');await pg.wait_for_timeout(200)
    await pg.click('[data-act=wPick][data-v=boss]');await pg.click('[data-act=wStart]');await pg.wait_for_timeout(500)
    await pg.click('#bPlay');await pg.keyboard.down('Space');await pg.wait_for_timeout(3500);await pg.keyboard.up('Space')
    await pg.locator('#stageBox').screenshot(path=str(OUT/'s_boss.png'))
    print('errs',errs)
    # phone
    m=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=3,is_mobile=True,has_touch=True)
    await m.goto(URL);await m.wait_for_timeout(600)
    await m.evaluate("location.hash='new'");await m.wait_for_timeout(300)
    await m.tap('[data-act=wPick][data-v=adventure]');await m.tap('[data-act=wStart]');await m.wait_for_timeout(500)
    await m.screenshot(path=str(OUT/'s_phone_play.png'))
    await m.tap('[data-act=mode][data-v=blk]');await m.wait_for_timeout(300)
    await m.screenshot(path=str(OUT/'s_phone_blk.png'))
    await b.close()
asyncio.run(main())
