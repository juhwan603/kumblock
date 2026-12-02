const {JSDOM}=require('jsdom');const fs=require('fs');
const html=fs.readFileSync(require('path').join(__dirname,'../index.html'),'utf8');let reply=null;
const dom=new JSDOM(html,{runScripts:'dangerously',url:'https://x.test/#make',pretendToBeVisual:true,beforeParse(w){
 const ctx=new Proxy({},{get:(o,k)=>k==='measureText'?()=>({width:40}):k==='createLinearGradient'?()=>({addColorStop(){}}):(k in o?o[k]:()=>{}),set:(o,k,v)=>{o[k]=v;return true}});
 w.HTMLCanvasElement.prototype.getContext=function(){return ctx};w.HTMLCanvasElement.prototype.toDataURL=()=>'data:,';w.scrollTo=()=>{};w.Element.prototype.scrollIntoView=function(){};
 w.HTMLDialogElement.prototype.showModal=function(){this.open=true;const d=this;if(d.id==='dlg')setTimeout(()=>{d.returnValue='ok';d.close()},5)};w.HTMLDialogElement.prototype.close=function(){this.open=false;this.dispatchEvent(new w.Event('close'))};
 w.Element.prototype.getBoundingClientRect=function(){return {left:0,top:0,width:320,height:320,right:320,bottom:320}};
 const sample=async()=>({text:''});sample.json=async(p)=>reply(p);w.claude={use:async n=>n==='sample'?sample:null};}});
const w=dom.window,d=w.document;w.addEventListener('error',e=>console.log('ERR',e.message,e.error&&e.error.stack.split('\n')[1]));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));const click=s=>d.querySelector(s).click();
const pe=(el,type,x,y)=>{const ev=new w.MouseEvent(type,{bubbles:true,cancelable:true,clientX:x,clientY:y,button:0});Object.defineProperty(ev,'pointerId',{value:1});Object.defineProperty(ev,'pointerType',{value:'mouse'});el.dispatchEvent(ev)};
const prog=()=>{const S=JSON.parse(w.localStorage.getItem('vibe-station-blocks-v1'));return S.projects.find(p=>p.id===S.cur).prog};
(async()=>{await sleep(30);
 click('[data-act=mode][data-v=deco]');await sleep(5);click('[data-act=selS][data-sid=hero]');await sleep(5);click('[data-act=draw]');await sleep(5);
 const c=d.querySelector('#drC');d.querySelector('[data-dr=clear]').click();pe(c,'pointerdown',10,10);pe(c,'pointermove',150,150);pe(c,'pointerup',150,150);d.querySelector('#drOk').click();await sleep(5);
 console.log('drawn look:',prog().sprites.find(s=>s.id==='hero').look.slice(0,4),'view:',d.querySelector('.modes [aria-pressed=true]').textContent,'btn:',d.querySelector('[data-act=draw]').textContent);
 // add friend via drawing
 click('[data-act=addS]');await sleep(5);click('[data-act=drawNew]');await sleep(5);pe(c,'pointerdown',60,60);pe(c,'pointerup',60,60);d.querySelector('#drOk').click();await sleep(5);
 console.log('new friend selected in deco:',d.querySelector('.spr[aria-pressed=true]').textContent.trim(),'sprites',prog().sprites.length);
 // hint flow from AI view
 reply=()=>({steps:['무대를 골라요','‘점수가 □점이 되면’을 놓아요'],blocks:['scoreIs','win'],sprite:'stage'});
 click('[data-act=mode][data-v=ai]');await sleep(5);click('[data-act=aiMode][data-v=hint]');await sleep(5);const ai=d.querySelector('#aiIn');ai.value='이기게';ai.dispatchEvent(new w.Event('input',{bubbles:true}));click('[data-act=aiSend]');await sleep(40);
 console.log('hint ->',d.querySelector('.modes [aria-pressed=true]').textContent,'cat:',d.querySelector('.catB[aria-pressed=true]').textContent,'glow:',d.querySelectorAll('.glow').length,'hint card:',!!d.querySelector('.hint'));
 click('[data-act=selS][data-sid=stage]');await sleep(5);d.querySelector('.glow').click();await sleep(5);console.log('mission line after hint add exists in play view:');click('[data-act=mode][data-v=play]');await sleep(5);console.log(' ',d.querySelector('.mnext').textContent);
 // save points in AI view
 click('[data-act=mode][data-v=ai]');await sleep(5);d.querySelector('details.hist').open=true;click('[data-act=verSave]');await sleep(5);console.log('save points:',d.querySelectorAll('.vchip').length);
})();
