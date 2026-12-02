const {JSDOM}=require('jsdom');const fs=require('fs');
const html=fs.readFileSync(require('path').join(__dirname,'../index.html'),'utf8');
const dom=new JSDOM(html,{runScripts:'dangerously',url:'https://x.test/',pretendToBeVisual:true,beforeParse(w){
 const ctx=new Proxy({},{get:(o,k)=>k==='measureText'?()=>({width:40}):k==='createLinearGradient'?()=>({addColorStop(){}}):(k in o?o[k]:()=>{}),set:(o,k,v)=>{o[k]=v;return true}});
 w.HTMLCanvasElement.prototype.getContext=function(){return ctx};w.HTMLCanvasElement.prototype.toDataURL=()=>'data:,';w.scrollTo=()=>{};
}});
const w=dom.window,d=w.document;w.addEventListener('error',e=>console.log('ERR',e.message,e.error&&e.error.stack.split('\n')[1]));
const go=h=>{w.location.hash=h;w.dispatchEvent(new w.HashChangeEvent('hashchange'))};
setTimeout(()=>{
 const gens=[...new Set([...d.querySelectorAll('[data-act=wz][data-f=g]')].map(b=>b.dataset.v))];
 go('new');const all=['jump','fly','survive','race','climb','rhythm','hatch','catch','dodge','shoot','whack','bounce'];console.log('templates',all.join(','));
 for(const g of all){go('new');d.querySelector('[data-act=wBack]')&&d.querySelector('[data-act=wBack]').click();d.querySelector('[data-act=wMore]')&&d.querySelector('[data-act=wMore]').click();d.querySelector(`[data-act=wPick][data-v=${g}]`).click();d.querySelector('[data-act=wStart]').click()}
 const S=JSON.parse(w.localStorage.getItem('vibe-station-blocks-v1'));
 for(const p of S.projects){
  const c=d.createElement('canvas');const e=new w.VSEngine(c);e.setProg(p.prog,p.title);
  e.reset();e.state='play';e.all().forEach(o=>e.fire(o,'start'));let maxInst=0,ev={};
  for(let f=0;f<5400&&e.state==='play';f++){
   const hero=e.inst.find(o=>o.sid==='hero');
   if(p.from==='fly'){const gate=e.inst.filter(o=>o.look==='gate').sort((a,b)=>a.x-b.x).find(o=>o.x>hero.x-40);const ty=gate?gate.y+18:180;if(hero&&(f<2||hero.y>ty&&hero.vy>=0))e.key('space',true);else e.key('space',false)}
   else if(p.from==='rhythm'||p.from==='whack'||p.from==='hatch'){if(f%12===0){const t=e.inst.filter(o=>o.sid!=='hero'||p.from!=='rhythm').sort((a,b)=>b.y-a.y)[0];if(t)e.tapAt({x:t.x,y:t.y})}}
   else if(p.from==='climb'){const pads=e.inst.filter(o=>o.plat&&o.y>hero.y-10).sort((a,b)=>a.y-b.y);const tgt=pads.filter(o=>o.y<hero.y+40)[0]||pads[0];e.key('left',!!tgt&&tgt.x<hero.x-10);e.key('right',!!tgt&&tgt.x>hero.x+10)}
   else{if(f%30===0){e.key('left',false);e.key('right',false);e.key(Math.random()<.5?'left':'right',true)}if(f%40===0)e.key('space',true);if(f%40===2)e.key('space',false);
    if(p.from==='jump'&&f%25===0){const box=e.inst.find(o=>o.sid==='box');if(box&&box.x<200&&box.x>80)e.key('space',true)}}
   e.step(1);maxInst=Math.max(maxInst,e.inst.length);
  }
  console.log((p.from||'?').padEnd(8),'state',e.state.padEnd(5),'score',String(e.score).padStart(3),'lives',e.lives,'t',e.t.toFixed(1)+'s','max',maxInst,'timer',e.timer.toFixed(0),'bg',e.bgNow||'-','blocks',p.prog.sprites.length,'tunes',p.prog.tunes.length);
 }
},30);
