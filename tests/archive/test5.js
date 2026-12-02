const {JSDOM}=require('jsdom');const fs=require('fs');
const html=fs.readFileSync(require('path').join(__dirname,'../../index.html'),'utf8');
let prompts=[];let reply=null;
const dom=new JSDOM(html,{runScripts:'dangerously',url:'https://x.test/',pretendToBeVisual:true,beforeParse(w){
 const ctx=new Proxy({},{get:(o,k)=>k==='measureText'?()=>({width:40}):k==='createLinearGradient'?()=>({addColorStop(){}}):(k in o?o[k]:()=>{}),set:(o,k,v)=>{o[k]=v;return true}});
 w.HTMLCanvasElement.prototype.getContext=function(){return ctx};w.HTMLCanvasElement.prototype.toDataURL=()=>'data:image/png;base64,AA';
 w.scrollTo=()=>{};w.Element.prototype.scrollIntoView=function(){};
 w.HTMLDialogElement.prototype.showModal=function(){this.open=true;const d=this;if(d.id==='dlg')setTimeout(()=>{d.returnValue='ok';d.close()},5)};w.HTMLDialogElement.prototype.close=function(){this.open=false;this.dispatchEvent(new w.Event('close'))};
 const sample=async(p,o)=>({text:'x'});sample.json=async(p,o)=>{prompts.push(p);o.onText&&o.onText({text:'"t":1 "t":2'});return reply(p)};
 w.claude={use:async n=>n==='sample'?sample:null};
}});
const w=dom.window,d=w.document;w.addEventListener('error',e=>console.log('ERR',e.message,e.error&&e.error.stack));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const go=h=>{w.location.hash=h;w.dispatchEvent(new w.HashChangeEvent('hashchange'))};
const txt=()=>d.querySelector('#view').textContent.replace(/\s+/g,' ');
const E=w.VSEngine;
(async()=>{
 await sleep(30);
 console.log('HOME:',txt().slice(0,200));
 // engine sim for each template via wizard
 for(const g of ['catch','dodge','jump','shoot','whack','bounce']){
  go('new');await sleep(5);d.querySelector(`[data-act=wz][data-v=${g}]`).click();d.querySelector('[data-act=wStart]').click();await sleep(10);
  // simulate engine headless
  const c=d.createElement('canvas');const e=new E(c);const P=JSON.parse(JSON.stringify(w.eval('null')||{}));
 }
 go('home');await sleep(5);console.log('cards',d.querySelectorAll('.gcard').length);
 // headless engine simulations
 const src=fs.readFileSync('/home/claude/vibe-station/src/app.js','utf8');
 go('make');await sleep(10);
 console.log('MAKE:',txt().slice(0,260));
 console.log('sprite tabs:',[...d.querySelectorAll('.spr')].map(x=>x.textContent.trim()).join('|'));
 console.log('stacks:',d.querySelectorAll('.stack').length,'blocks:',d.querySelectorAll('.stack .blk').length);
 // click play
 d.querySelector('[data-act=play]').click();await sleep(50);console.log('mission line:',d.querySelector('.mnext').textContent);
 d.querySelector('[data-act=stop]').click();
 // tweak a number
 const ni=d.querySelector('.stack input[type=number]');ni.value='9';ni.dispatchEvent(new w.Event('change',{bubbles:true}));await sleep(5);
 console.log('after tweak:',d.querySelector('.mnext').textContent, 'undo enabled',!d.querySelector('[data-act=undo]').disabled);
 // select sprite hero and add blocks
 d.querySelector('[data-act=selS]:not([data-sid=stage])').click();await sleep(5);
 d.querySelector('[data-act=cat][data-v=ev]').click();d.querySelector('[data-act=pal][data-t=keyPress]').click();await sleep(5);
 d.querySelector('[data-act=pal][data-t=jump]')||d.querySelector('[data-act=cat][data-v=mv]').click();
 d.querySelector('[data-act=pal][data-t=jump]').click();await sleep(5);
 const sel=d.querySelector('.stack.sel');console.log('new stack:',sel&&sel.textContent.replace(/\s+/g,' '));
 console.log('help:',d.querySelector('#helpT').textContent);
 // AI do mode
 reply=p=>{const m=p.match(/## 지금 게임\n(.*)\n/);const prog=JSON.parse(m[1]);prog.stage.bg='sea';prog.stage.scripts.push({id:'new1',ev:{t:'scoreIs',n:20},acts:[{id:'new2',t:'win'}]});return {explain:'바다로 바꾸고 20점이면 이기게 했어요.',program:prog}};
 d.querySelector('[data-act=aiChip]').click();d.querySelector('[data-act=aiSend]').click();await sleep(60);
 console.log('PROP:',d.querySelector('.prop')&&d.querySelector('.prop').textContent.replace(/\s+/g,' ').slice(0,200));
 d.querySelector('[data-act=selS][data-sid=stage]').click();await sleep(5);
 console.log('marks new:',d.querySelectorAll('.m-new').length,'chg tab:',d.querySelector('.spr .tag')?.textContent,'palette disabled:',d.querySelector('.pb').disabled);
 d.querySelector('[data-act=pOk]').click();await sleep(5);
 console.log('after accept:',d.querySelector('.mnext').textContent,'vers:',[...d.querySelectorAll('.vchip')].map(x=>x.textContent).join(','));
 // hint mode
 reply=p=>({steps:['무대를 골라요.','‘점수가 □점이 되면’ 블록을 놓아요.'],blocks:['scoreIs','win'],sprite:'stage'});
 d.querySelector('[data-act=aiMode][data-v=hint]').click();const ai=d.querySelector('#aiIn');ai.value='이기게 하고 싶어';ai.dispatchEvent(new w.Event('input',{bubbles:true}));
 d.querySelector('[data-act=aiSend]').click();await sleep(60);
 console.log('HINT:',d.querySelector('.hint').textContent.replace(/\s+/g,' ').slice(0,160),'glow:',d.querySelectorAll('.glow').length);
 d.querySelector('.glow').click();await sleep(5);console.log('after hint add:',d.querySelector('.mnext').textContent);
 // export
 const exp=w.eval('1');
 console.log('prompt0 len',prompts[0].length);
 go('book');await sleep(5);console.log('BOOK blocks',d.querySelectorAll('.dict .blk').length);
 // AI wizard
 reply=p=>({explain:'펭귄 게임이에요',program:{stage:{bg:'snow',scripts:[{ev:{t:'every',sec:1},acts:[{t:'spawn',target:'fish',pos:'randTop'}]}]},lives:3,sprites:[{id:'peng',name:'펭귄',look:'penguin',color:'#3fa7ff',pos:'bottom',start:true,scripts:[{ev:{t:'tick'},acts:[{t:'follow',axis:'x'},{t:'bogus'}]}]},{id:'fish',look:'fish',start:false,scripts:[{ev:{t:'spawned'},acts:[{t:'speed',dir:'down',n:99}]},{ev:{t:'touch',target:'peng'},acts:[{t:'score',n:1},{t:'hide'}]},{ev:{t:'touch',target:'ghost'},acts:[]}]}]}});
 go('new');await sleep(5);d.querySelector('[data-act=wz][data-v=ai]').click();await sleep(5);const ta=d.querySelector('#wDesc');ta.value='펭귄이 생선 모으기';ta.dispatchEvent(new w.Event('input',{bubbles:true}));
 d.querySelector('[data-act=wGen]').click();await sleep(80);
 console.log('after gen view:',w.location.hash, txt().slice(0,120));
 console.log('blocks:',d.querySelectorAll('.stack .blk').length);
})();
