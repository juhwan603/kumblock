const {JSDOM}=require('jsdom');const fs=require('fs');
const html=fs.readFileSync(require('path').join(__dirname,'../index.html'),'utf8');
const dom=new JSDOM(html,{runScripts:'dangerously',url:'https://x.test/',pretendToBeVisual:true,beforeParse(w){const ctx=new Proxy({},{get:(o,k)=>k==='measureText'?()=>({width:40}):k==='createLinearGradient'?()=>({addColorStop(){}}):(k in o?o[k]:()=>{}),set:(o,k,v)=>{o[k]=v;return true}});w.HTMLCanvasElement.prototype.getContext=function(){return ctx};w.HTMLCanvasElement.prototype.toDataURL=()=>'data:,';w.scrollTo=()=>{};}});
const w=dom.window,d=w.document;w.addEventListener('error',e=>console.log('ERR',e.message,e.error&&e.error.stack.split('\n')[1]));
const go=h=>{w.location.hash=h;w.dispatchEvent(new w.HashChangeEvent('hashchange'))};
setTimeout(()=>{
 for(const g of ['adventure','maze','boss']){go('new');d.querySelector('[data-act=wBack]')?.click();d.querySelector('[data-act=wMore]')?.click();d.querySelector(`[data-act=wPick][data-v=${g}]`).click();d.querySelector('[data-act=wStart]').click()}
 const S=JSON.parse(w.localStorage.getItem('vibe-station-blocks-v1'));
 for(const p of S.projects.slice(0,3).reverse()){
  const e=new w.VSEngine(d.createElement('canvas'));e.setProg(p.prog,p.title);e.reset();e.state='play';e.all().forEach(o=>e.fire(o,'start'));e.enterLevel();
  const log={stomps:0,lvl:1,maxCam:0,minHeroY:999,landed:0};const origRun=e.run.bind(e);
  let stuck=0,lastX=0;
  for(let f=0;f<7200&&e.state==='play';f++){
   const h=e.inst.find(o=>o.sid==='hero');if(!h){e.step(1);continue}
   if(p.from==='adventure'){e.key('right',true);
     const ahead=Math.floor((h.x+30)/40),row=Math.floor((h.y)/40);const gapAhead=e.tAt(ahead,7)==='.'||e.tAt(ahead+1,7)==='.';const wall=e.tAt(ahead,row)==='b'||e.tAt(ahead,row)==='g';
     const spikeAhead=e.tAt(ahead,6)==='s'||e.tAt(ahead+1,6)==='s';const enemy=e.inst.find(o=>o.sid==='slime'&&o.x>h.x&&o.x-h.x<70&&Math.abs(o.y-h.y)<40);
     if((gapAhead||wall||spikeAhead||enemy||Math.abs(h.x-lastX)<.1)&&h.onG){e.key('space',true)}else e.key('space',false);lastX=h.x}
   if(p.from==='boss'){const b=e.inst.find(o=>o.sid==='boss');if(b){e.key('left',b.x<h.x-10);e.key('right',b.x>h.x+10)}const fire=e.inst.find(o=>o.sid==='fire'&&Math.abs(o.x-h.x)<30&&o.y>200);if(fire){e.key('left',true)}e.key('space',f%10<5)}
   if(p.from==='maze'){/* idle */}
   const lv=e.level;e.step(1);if(e.level!==lv)log.lvl=e.level;log.maxCam=Math.max(log.maxCam,e.camX);if(h.onG)log.landed++;
  }
  const boss=e.inst.find(o=>o.sid==='boss');
  console.log(p.from.padEnd(10),'state',e.state,'score',e.score,'lives',e.lives,'level',e.level,'t',e.t.toFixed(1),'maxCam',Math.round(log.maxCam),'tiles',!!e.tiles,'parts',e.parts.length,boss?'bossHP '+boss.hp+'/'+boss.hpMax:'','coinsLeft',e.tiles?e.tiles.filter(c=>c==='c').length:'-');
 }
},30);
