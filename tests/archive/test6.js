const {JSDOM}=require('jsdom');const fs=require('fs');
const html=fs.readFileSync(require('path').join(__dirname,'../../index.html'),'utf8');
const dom=new JSDOM(html,{runScripts:'dangerously',url:'https://x.test/',pretendToBeVisual:true,beforeParse(w){
 const ctx=new Proxy({},{get:(o,k)=>k==='measureText'?()=>({width:40}):k==='createLinearGradient'?()=>({addColorStop(){}}):(k in o?o[k]:()=>{}),set:(o,k,v)=>{o[k]=v;return true}});
 w.HTMLCanvasElement.prototype.getContext=function(){return ctx};w.HTMLCanvasElement.prototype.toDataURL=()=>'data:,';w.scrollTo=()=>{};
}});
const w=dom.window,d=w.document;w.addEventListener('error',e=>console.log('ERR',e.message));
const go=h=>{w.location.hash=h;w.dispatchEvent(new w.HashChangeEvent('hashchange'))};
setTimeout(()=>{
 for(const g of ['catch','dodge','jump','shoot','whack','bounce']){go('new');d.querySelector(`[data-act=wz][data-v=${g}]`).click();d.querySelector('[data-act=wStart]').click()}
 const S=JSON.parse(w.localStorage.getItem('vibe-station-blocks-v1'));
 for(const p of S.projects){
  const c=d.createElement('canvas');const e=new w.VSEngine(c);e.setProg(p.prog,p.title);
  e.reset();e.state='play';e.all().forEach(o=>e.fire(o,'start'));
  let maxInst=0,ev={};const orig=e.fire.bind(e);
  for(let f=0;f<3600&&e.state==='play';f++){
   // bot: move hero toward nearest good item / random
   const hero=e.inst.find(o=>o.sid==='hero'||o.sid==='pad');
   if(f%30===0){e.key('left',false);e.key('right',false);e.key(Math.random()<.5?'left':'right',true)}
   if(f%40===0){e.key('space',true)}if(f%40===2)e.key('space',false);
   if(p.from==='whack'&&f%20===0){const t=e.inst[0];if(t)e.tapAt({x:t.x,y:t.y})}
   if(p.from==='jump'&&f%25===0){const box=e.inst.find(o=>o.sid==='box');if(box&&box.x<200&&box.x>80)e.key('space',true)}
   e.step(1);maxInst=Math.max(maxInst,e.inst.length);
  }
  console.log((p.from||'?').padEnd(7),'state',e.state.padEnd(5),'score',String(e.score).padStart(3),'lives',e.lives,'t',e.t.toFixed(1)+'s','maxInst',maxInst,'blocks',p.prog.sprites.length);
 }
},30);
