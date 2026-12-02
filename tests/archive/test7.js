const {JSDOM}=require('jsdom');const fs=require('fs');
const html=fs.readFileSync(require('path').join(__dirname,'../../index.html'),'utf8');
let target=null;
const dom=new JSDOM(html,{runScripts:'dangerously',url:'https://x.test/#make',pretendToBeVisual:true,beforeParse(w){
 const ctx=new Proxy({},{get:(o,k)=>k==='measureText'?()=>({width:40}):k==='createLinearGradient'?()=>({addColorStop(){}}):(k in o?o[k]:()=>{}),set:(o,k,v)=>{o[k]=v;return true}});
 w.HTMLCanvasElement.prototype.getContext=function(){return ctx};w.HTMLCanvasElement.prototype.toDataURL=()=>'data:,';w.scrollTo=()=>{};w.scrollBy=()=>{};w.Element.prototype.scrollIntoView=function(){};
 w.HTMLDialogElement.prototype.showModal=function(){this.open=true;const d=this;if(d.id==='dlg')setTimeout(()=>{d.returnValue='ok';d.close()},5)};w.HTMLDialogElement.prototype.close=function(){this.open=false;this.dispatchEvent(new w.Event('close'))};
 w.document.elementFromPoint=()=>target;
 w.Element.prototype.getBoundingClientRect=function(){return {left:0,top:0,width:320,height:320,right:320,bottom:320}};
}});
const w=dom.window,d=w.document;w.addEventListener('error',e=>console.log('ERR',e.message,e.error&&e.error.stack&&e.error.stack.split('\n')[1]));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const pe=(el,type,x,y,ptype='mouse')=>{const ev=new w.MouseEvent(type,{bubbles:true,cancelable:true,clientX:x,clientY:y,button:0});Object.defineProperty(ev,'pointerId',{value:1});Object.defineProperty(ev,'pointerType',{value:ptype});el.dispatchEvent(ev)};
const prog=()=>JSON.parse(w.localStorage.getItem('vibe-station-blocks-v1')).projects[0].prog;
(async()=>{
 await sleep(30);
 // select hero sprite
 d.querySelector('[data-act=selS][data-sid=hero]').click();await sleep(5);
 console.log('tabs',[...d.querySelectorAll('.spr')].map(x=>x.dataset.sid+':'+x.getAttribute('aria-pressed')).join(','),'sset',d.querySelector('.sset')&&d.querySelector('.sset').textContent.slice(0,80));console.log('sset buttons:',[...d.querySelectorAll('.sset button')].map(b=>b.textContent).join('|'));
 // DRAW
 d.querySelector('[data-act=draw]').click();await sleep(5);
 console.log('draw open:',d.querySelector('#drawDlg').open,'name:',d.querySelector('#drName').value);
 d.querySelector('[data-dr=clear]').click();
 const c=d.querySelector('#drC');
 pe(c,'pointerdown',10,10);pe(c,'pointermove',100,10);pe(c,'pointermove',100,100);pe(c,'pointerup',100,100);
 d.querySelector('[data-dr=tool][data-v=fill]').click();d.querySelector('[data-dr=col][data-v="5"]').click();pe(c,'pointerdown',300,300);
 d.querySelector('#drName').value='번개 고양이';
 d.querySelector('#drOk').click();await sleep(10);
 let p=prog();const hero=p.sprites.find(s=>s.id==='hero');
 console.log('art:',p.art.length,p.art[0].name,'px nonzero:',[...p.art[0].px].filter(ch=>ch!=='0').length,'hero look:',hero.look);
 console.log('look select has art:',[...d.querySelectorAll('[data-sf=look] option')].some(o=>o.value.startsWith('art:')),'btn:',d.querySelector('[data-act=draw]').textContent);
 // engine dims for art
 const E=w.VSEngine;const cv=d.createElement('canvas');const e=new E(cv);e.setProg(p,'t');console.log('art inst dims:',e.inst.map(o=>o.look+':'+Math.round(o.w)+'x'+Math.round(o.h)).join(' '));
 // export contains art
 // DRAW NEW via add dialog
 d.querySelector('[data-act=addS]').click();await sleep(5);d.querySelector('[data-act=drawNew]').click();await sleep(5);
 pe(c,'pointerdown',50,50);pe(c,'pointerup',50,50);d.querySelector('#drOk').click();await sleep(10);
 p=prog();console.log('sprites now:',p.sprites.map(s=>s.name+'('+s.look.slice(0,4)+')').join(','),'art count',p.art.length,'selected tab:',d.querySelector('.spr[aria-pressed=true]').textContent.trim());
 // DRAG: palette block 'jump' to a stack on hero
 d.querySelector('[data-act=selS][data-sid=hero]').click();await sleep(5);
 d.querySelector('[data-act=cat][data-v=mv]').click();await sleep(5);
 const before=prog().sprites.find(s=>s.id==='hero').scripts.map(s=>s.acts.length);
 const pal=d.querySelector('[data-drag=pal][data-t=jump]');const stack=d.querySelectorAll('.stack')[1];target=stack.querySelector('.blk');
 pe(pal,'pointerdown',5,5);pe(pal,'pointermove',30,40);pe(pal,'pointermove',60,500);
 console.log('ghost:',!!d.querySelector('.ghost'),'dropLine:',!!d.querySelector('.dropLine'));
 pe(pal,'pointerup',60,500);await sleep(5);
 const after=prog().sprites.find(s=>s.id==='hero').scripts.map(s=>s.acts.length);
 console.log('acts before',before,'after',after,'last act of stack2:',prog().sprites.find(s=>s.id==='hero').scripts[1].acts.slice(-1)[0].t);
 // DRAG existing block to trash
 const blk=d.querySelectorAll('.stack')[1].querySelector('.blk[data-drag=act]');target=d.querySelector('#trash');
 pe(blk,'pointerdown',5,5);pe(blk,'pointermove',40,40);console.log('trash on:',d.querySelector('#trash').className);pe(blk,'pointerup',40,40);await sleep(5);
 console.log('after trash:',prog().sprites.find(s=>s.id==='hero').scripts.map(s=>s.acts.length));
 // move block between stacks
 const s0=d.querySelectorAll('.stack')[0];const mv=d.querySelectorAll('.stack')[1].querySelector('.blk[data-drag=act]');target=s0.querySelector('.blk');
 pe(mv,'pointerdown',5,5);pe(mv,'pointermove',40,40);pe(mv,'pointerup',40,40);await sleep(5);
 console.log('after move:',prog().sprites.find(s=>s.id==='hero').scripts.map(s=>s.acts.length));
 // click suppression: a click right after drag should be ignored
 // touch: short tap should not drag
 const pal2=d.querySelector('[data-drag=pal]');pe(pal2,'pointerdown',5,5,'touch');pe(pal2,'pointermove',40,5,'touch');console.log('touch scroll cancels drag:',!d.querySelector('.ghost'));pe(pal2,'pointerup',40,5,'touch');
 // touch long press
 pe(pal2,'pointerdown',5,5,'touch');await sleep(400);console.log('long press ghost:',!!d.querySelector('.ghost'));target=null;pe(pal2,'pointerup',5,5,'touch');
 // export html contains art
 w.VSEngine && console.log('export has art:', (()=>{const s=d.querySelector('#engineSrc').textContent;return s.includes('artReg')})());
 // AI forAI strip px
 console.log('done');
})();
