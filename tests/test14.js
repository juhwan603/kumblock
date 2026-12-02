const {JSDOM}=require('jsdom');const fs=require('fs');
const html=fs.readFileSync(require('path').join(__dirname,'../index.html'),'utf8');let reply=null;
const dom=new JSDOM(html,{runScripts:'dangerously',url:'https://x.test/',pretendToBeVisual:true,beforeParse(w){
 const ctx=new Proxy({},{get:(o,k)=>k==='measureText'?()=>({width:40}):k==='createLinearGradient'?()=>({addColorStop(){}}):(k in o?o[k]:()=>{}),set:(o,k,v)=>{o[k]=v;return true}});
 w.HTMLCanvasElement.prototype.getContext=function(){return ctx};w.HTMLCanvasElement.prototype.toDataURL=()=>'data:,';w.scrollTo=()=>{};w.Element.prototype.scrollIntoView=function(){};
 w.HTMLDialogElement.prototype.showModal=function(){this.open=true;const d=this;if(d.id==='dlg')setTimeout(()=>{d.returnValue='ok';d.close()},5)};w.HTMLDialogElement.prototype.close=function(){this.open=false;this.dispatchEvent(new w.Event('close'))};
 w.Element.prototype.getBoundingClientRect=function(){return {left:0,top:0,width:720,height:270,right:720,bottom:270}};
 const sample=async()=>({text:''});sample.json=async(p)=>reply(p);w.claude={use:async n=>n==='sample'?sample:null};}});
const w=dom.window,d=w.document;w.addEventListener('error',e=>console.log('ERR',e.message,e.error&&e.error.stack.split('\n')[1]));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));const click=s=>{const el=d.querySelector(s);if(!el)throw new Error('missing '+s);el.click()};
const pe=(el,type,x,y)=>{const ev=new w.MouseEvent(type,{bubbles:true,cancelable:true,clientX:x,clientY:y,button:0});Object.defineProperty(ev,'pointerId',{value:1});Object.defineProperty(ev,'pointerType',{value:'mouse'});el.dispatchEvent(ev)};
const prog=()=>{const S=JSON.parse(w.localStorage.getItem('vibe-station-blocks-v1'));return S.projects.find(p=>p.id===S.cur).prog};
(async()=>{await sleep(30);
 // demo game: deco -> map -> new
 click('.gcard');await sleep(10);click('[data-act=mode][data-v=deco]');await sleep(5);
 console.log('deco tabs:',[...d.querySelectorAll('.decoSeg button')].map(b=>b.textContent).join(','));
 click('[data-act=deco][data-v=map]');await sleep(5);console.log('map empty state:',d.querySelector('.decoBox h2').textContent);
 click('[data-act=mapNew]');await sleep(5);console.log('map dialog open:',d.querySelector('#mapDlg').open,'tools',d.querySelectorAll('#mpTools button').length);
 const c=d.querySelector('#mpC');
 // paint bricks at row 4 cols 5-8 (cell 30px; canvas 720px wide => 24 cols)
 click('#mpTools [data-mt=b]');pe(c,'pointerdown',5*30+15,4*30+15);pe(c,'pointermove',8*30+15,4*30+15);pe(c,'pointerup',8*30+15,4*30+15);
 click('#mpTools [data-mt=c]');pe(c,'pointerdown',6*30+15,3*30+15);pe(c,'pointerup',6*30+15,3*30+15);
 click('#mpTools [data-mt=f]');pe(c,'pointerdown',22*30+15,6*30+15);pe(c,'pointerup',22*30+15,6*30+15);
 click('#mpTools [data-mt=P]');console.log('place row visible:',!d.querySelector('#mpPlaceRow').hidden);d.querySelector('#mpSprite').value='rock';pe(c,'pointerdown',12*30+15,6*30+15);pe(c,'pointerup',12*30+15,6*30+15);
 d.querySelector('#mpW').value='48';d.querySelector('#mpW').dispatchEvent(new w.Event('change'));
 click('#mpOk');await sleep(10);let pr=prog();const m=pr.maps[0];
 const row=r=>m.t.slice(r*m.w,(r+1)*m.w);console.log('saved map w',m.w,'\n row3',row(3),'\n row4',row(4),'\n row6',row(6),'\n row7',row(7),'\n places',JSON.stringify(m.places));
 console.log('map section now:',d.querySelectorAll('.mapPrev').length,'preview(s); add level btn:',!!d.querySelector('[data-act=mapAdd]'));
 // engine with this map: camera auto-follow (no camFollow block in demo)
 const e=new w.VSEngine(d.createElement('canvas'));e.setProg(pr,'');e.reset();console.log('engine worldW',e.worldW,'auto camT',e.camT&&e.camT.sid,'rock placed instances',e.inst.filter(o=>o.sid==='rock').length);
 // add level 2
 click('[data-act=mapAdd]');await sleep(5);click('#mpOk');await sleep(5);console.log('levels:',prog().maps.length);
 // new blocks in palette
 click('[data-act=mode][data-v=blk]');await sleep(5);
 for(const k of ['ev','mv','lk','gm']){click(`[data-act=cat][data-v=${k}]`);await sleep(2);console.log(k,[...d.querySelectorAll('.pb')].length,'blocks')}
 // AI keeps maps when it omits them
 reply=p=>{const mm=p.match(/## 지금 게임\n(.*)\n/);const g=JSON.parse(mm[1]);delete g.maps;g.stage.bg='sea';return {explain:'바다',program:g}};
 click('[data-act=mode][data-v=ai]');await sleep(5);const ai=d.querySelector('#aiIn');ai.value='바다로';ai.dispatchEvent(new w.Event('input',{bubbles:true}));click('[data-act=aiSend]');await sleep(40);click('[data-act=pOk]');await sleep(5);
 console.log('maps after AI without maps:',prog().maps.length,'bg',prog().stage.bg);
 // AI makes a map
 reply=p=>{const mm=p.match(/## 지금 게임\n(.*)\n/);const g=JSON.parse(mm[1]);g.maps=[{w:12,t:'.'.repeat(12*7)+'g'.repeat(24),places:[{sid:'hero',cx:1,cy:6},{sid:'ghostX',cx:2,cy:2}]}];return {explain:'맵',program:g}};
 click('[data-act=mode][data-v=ai]');await sleep(5);{const a2=d.querySelector('#aiIn');a2.value='맵 만들어줘';a2.dispatchEvent(new w.Event('input',{bubbles:true}))}click('[data-act=aiSend]');await sleep(40);console.log('aiV text:',(d.querySelector('.aiV')||{}).textContent?.slice(0,200));console.log('banner mentions map:',/맵이 바뀌었어요/.test((d.querySelector('.prop')||d.body).textContent));click('[data-act=pOk]');await sleep(5);
 console.log('AI map accepted: levels',prog().maps.length,'w',prog().maps[0].w,'places',JSON.stringify(prog().maps[0].places));
 // stage fx toggle
 click('[data-act=mode][data-v=deco]');await sleep(5);click('[data-act=deco][data-v=friend]');await sleep(5);click('[data-act=selS][data-sid=stage]');await sleep(5);const fx=d.querySelector('[data-stf=fx]');fx.checked=false;fx.dispatchEvent(new w.Event('change',{bubbles:true}));await sleep(5);console.log('stage fx:',prog().stage.fx);
 // book has new blocks
 w.location.hash='book';w.dispatchEvent(new w.HashChangeEvent('hashchange'));await sleep(5);console.log('dictionary blocks:',d.querySelectorAll('.dict .blk').length);
})();
