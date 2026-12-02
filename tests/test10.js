const {JSDOM}=require('jsdom');const fs=require('fs');
const html=fs.readFileSync(require('path').join(__dirname,'../index.html'),'utf8');let reply=null,target=null;
const dom=new JSDOM(html,{runScripts:'dangerously',url:'https://x.test/',pretendToBeVisual:true,beforeParse(w){
 const ctx=new Proxy({},{get:(o,k)=>k==='measureText'?()=>({width:40}):k==='createLinearGradient'?()=>({addColorStop(){}}):(k in o?o[k]:()=>{}),set:(o,k,v)=>{o[k]=v;return true}});
 w.HTMLCanvasElement.prototype.getContext=function(){return ctx};w.HTMLCanvasElement.prototype.toDataURL=()=>'data:,';w.scrollTo=()=>{};w.scrollBy=()=>{};w.Element.prototype.scrollIntoView=function(){};
 w.HTMLDialogElement.prototype.showModal=function(){this.open=true;const d=this;if(d.id==='dlg')setTimeout(()=>{d.returnValue='ok';d.close()},5)};w.HTMLDialogElement.prototype.close=function(){this.open=false;this.dispatchEvent(new w.Event('close'))};
 w.document.elementFromPoint=()=>target;w.Element.prototype.getBoundingClientRect=function(){return {left:0,top:0,width:320,height:320,right:320,bottom:320}};
 const sample=async()=>({text:''});sample.json=async(p)=>reply(p);w.claude={use:async n=>n==='sample'?sample:null};
}});
const w=dom.window,d=w.document;w.addEventListener('error',e=>console.log('ERR',e.message,e.error&&e.error.stack.split('\n')[1]));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const pe=(el,type,x,y)=>{const ev=new w.MouseEvent(type,{bubbles:true,cancelable:true,clientX:x,clientY:y,button:0});Object.defineProperty(ev,'pointerId',{value:1});Object.defineProperty(ev,'pointerType',{value:'mouse'});el.dispatchEvent(ev)};
// count interactive controls on the screen (excluding blocks in palette/stacks and dialogs)
const count=()=>{const all=[...d.querySelectorAll('header button,header a,main button,main a,main select,main input,main textarea')].filter(el=>!el.closest('dialog')&&!el.closest('details:not([open])'));
 const blocks=all.filter(el=>el.closest('.blk')||el.classList.contains('pb'));const nav=all.filter(el=>!blocks.includes(el));
 const visTools=[...d.querySelectorAll('.blk.selB .bt2,.stack.sel>.blk.hat .bt2')].length;
 return `controls ${nav.length} (+${blocks.length-[...d.querySelectorAll('.bt2')].length+visTools} in blocks)`};
const click=sel=>{const el=d.querySelector(sel);if(!el)throw new Error('missing '+sel);el.click()};
const where=()=>w.location.hash+(d.querySelector('.modes [aria-pressed=true]')?' / '+d.querySelector('.modes [aria-pressed=true]').textContent:'')+(d.querySelector('.decoSeg [aria-pressed=true]')?' / '+d.querySelector('.decoSeg [aria-pressed=true]').textContent:'');
(async()=>{await sleep(30);
 console.log('HOME            ',count());
 // path: home -> card -> play view (1 tap)
 click('.gcard');await sleep(20);console.log('1 tap  ',where().padEnd(28),count());
 click('[data-act=mode][data-v=blk]');await sleep(5);console.log('2 taps ',where().padEnd(28),count());
 click('[data-act=mode][data-v=deco]');await sleep(5);console.log('2 taps ',where().padEnd(28),count());
 click('[data-act=deco][data-v=sound]');await sleep(5);console.log('3 taps ',where().padEnd(28),count());
 click('[data-act=deco][data-v=info]');await sleep(5);console.log('3 taps ',where().padEnd(28),count());
 click('[data-act=mode][data-v=ai]');await sleep(5);console.log('2 taps ',where().padEnd(28),count());
 click('header a[href="#book"]');await sleep(5);w.dispatchEvent(new w.HashChangeEvent('hashchange'));await sleep(5);console.log('1 tap  ',where().padEnd(28),count());
 w.location.hash='new';w.dispatchEvent(new w.HashChangeEvent('hashchange'));await sleep(5);
 d.querySelector('.gnew')||0;w.location.hash='home';w.dispatchEvent(new w.HashChangeEvent('hashchange'));await sleep(5);
 click('.gnew');await sleep(5);w.dispatchEvent(new w.HashChangeEvent('hashchange'));await sleep(5);console.log('1 tap  ',('#new step1').padEnd(28),count());
 click('[data-act=wPick][data-v=fly]');await sleep(5);console.log('2 taps ',('#new step2 (fly)').padEnd(28),count(),'title:',d.querySelector('#wTitle').value);
 click('[data-act=wz][data-f=hero][data-v=dino]');await sleep(5);console.log('        hero->dino title:',d.querySelector('#wTitle').value);
 click('[data-act=wStart]');await sleep(5);w.dispatchEvent(new w.HashChangeEvent('hashchange'));await sleep(10);console.log('3 taps ',where().padEnd(28),'title',d.querySelector('.mkTitle').textContent);
 // blk view: select a block -> tools appear only for it
 click('[data-act=mode][data-v=blk]');await sleep(5);click('[data-act=selS][data-sid=hero]');await sleep(5);
 const bx=d.querySelector('.stack .blk[data-bid] .bx');bx.click();console.log('selected block tools visible:',d.querySelectorAll('.blk.selB').length,'; addHere buttons:',d.querySelectorAll('.addHere').length);
 // palette has 4 categories
 console.log('palette cats:',[...d.querySelectorAll('.catB')].map(b=>b.textContent).join(','));
 click('[data-act=cat][data-v=lk]');await sleep(5);console.log('lk palette:',d.querySelectorAll('.pb').length,'blocks; sound link:',!!d.querySelector('[data-act=gotoSound]'));
 // play toggle label
 click('[data-act=mode][data-v=play]');await sleep(5);click('#bPlay');await sleep(30);console.log('play label:',d.querySelector('#bPlay').textContent);click('#bPlay');await sleep(5);console.log('stop label:',d.querySelector('#bPlay').textContent);
 // drag in blk view still works
 click('[data-act=mode][data-v=blk]');await sleep(5);click('[data-act=cat][data-v=mv]');await sleep(5);
 const pal=d.querySelector('[data-drag=pal][data-t=move]');const st=d.querySelector('.stack');target=st.querySelector('.blk');
 const before=d.querySelectorAll('.stack .blk').length;pe(pal,'pointerdown',5,5);pe(pal,'pointermove',30,40);pe(pal,'pointerup',30,40);await sleep(400);console.log('drag added block:',d.querySelectorAll('.stack .blk').length-before);
 // AI proposal switches to blk with banner, deco/ai disabled
 reply=p=>{const m=p.match(/## 지금 게임\n(.*)\n/);const g=JSON.parse(m[1]);g.stage.bg='sea';return {explain:'바다로 바꿨어요',program:g}};
 click('[data-act=mode][data-v=ai]');await sleep(5);const ai=d.querySelector('#aiIn');ai.value='바다로';ai.dispatchEvent(new w.Event('input',{bubbles:true}));click('[data-act=aiSend]');await sleep(40);
 console.log('after AI:',where(),'banner:',!!d.querySelector('.prop'),'deco disabled:',d.querySelector('[data-act=mode][data-v=deco]').disabled);
 click('[data-act=pOk]');await sleep(5);
 // deco: draw & sound buttons reachable
 click('[data-act=mode][data-v=deco]');await sleep(5);click('[data-act=selS][data-sid=hero]');await sleep(5);console.log('deco friend has draw:',!!d.querySelector('[data-act=draw]'),'add friend:',!!d.querySelector('[data-act=addS]'));
 click('[data-act=deco][data-v=sound]');await sleep(5);click('[data-act=sfxNew]');await sleep(5);console.log('sfx dialog:',d.querySelector('#sfxDlg').open);d.querySelector('#sfOk').click();await sleep(5);console.log('after sound save:',where(),d.querySelectorAll('[data-act=sfxPlay]').length,'sound(s)');
 // delete game
 click('[data-act=deco][data-v=info]');await sleep(5);const n0=JSON.parse(w.localStorage.getItem('vibe-station-blocks-v1')).projects.length;click('[data-act=delP]');await sleep(30);
 console.log('deleted:',n0,'->',JSON.parse(w.localStorage.getItem('vibe-station-blocks-v1')).projects.length,'at',w.location.hash);
 console.log('header controls:',[...d.querySelectorAll('header button,header a')].map(x=>x.textContent.trim()).join(' | '));
})();
