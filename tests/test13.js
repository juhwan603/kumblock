const {JSDOM}=require('jsdom');const fs=require('fs');
const html=fs.readFileSync(require('path').join(__dirname,'../index.html'),'utf8');
const dom=new JSDOM(html,{runScripts:'dangerously',url:'https://x.test/',pretendToBeVisual:true,beforeParse(w){const ctx=new Proxy({},{get:(o,k)=>k==='measureText'?()=>({width:40}):k==='createLinearGradient'?()=>({addColorStop(){}}):(k in o?o[k]:()=>{}),set:(o,k,v)=>{o[k]=v;return true}});w.HTMLCanvasElement.prototype.getContext=function(){return ctx};w.HTMLCanvasElement.prototype.toDataURL=()=>'data:,';w.scrollTo=()=>{};}});
const w=dom.window,d=w.document;const go=h=>{w.location.hash=h;w.dispatchEvent(new w.HashChangeEvent('hashchange'))};
setTimeout(()=>{go('new');d.querySelector('[data-act=wPick][data-v=adventure]').click();d.querySelector('[data-act=wStart]').click();
 const p=JSON.parse(w.localStorage.getItem('vibe-station-blocks-v1')).projects[0];
 const fresh=()=>{const e=new w.VSEngine(d.createElement('canvas'));e.setProg(JSON.parse(JSON.stringify(p.prog)),'');e.reset();e.state='play';e.all().forEach(o=>e.fire(o,'start'));e.enterLevel();return e};
 const tp=(e,h,x,y)=>{h.x=x;h.y=y;h.vy=0;e.camX=Math.max(0,Math.min(e.worldW-480,x-240));h.wasIn=true};
 const run=(e,n)=>{for(let i=0;i<n&&e.state==='play';i++)e.step(1)};
 let e=fresh(),h=e.inst.find(o=>o.sid==='hero');
 // coin: walk right over coins at cols 4-6 row 6
 e.key('right',true);run(e,40);e.key('right',false);console.log('coins: score',e.score,'coins left on row6 cols4-6:',[4,5,6].map(c=>e.tAt(c,6)).join(''));
 // spike: teleport hero above spike col 18
 h.x=18*40+20;h.y=150;h.tp=true;run(e,2);run(e,40);console.log('spike: lives',e.lives,'hero at home?',Math.round(h.x),Math.round(h.y),'inv',h.inv>0);
 // stomp: drop hero on a slime
 e=fresh();h=e.inst.find(o=>o.sid==='hero');let sl=e.inst.find(o=>o.sid==='slime');run(e,30);sl=e.inst.find(o=>o.sid==='slime');h.x=sl.x;h.y=sl.y-120;h.vy=0;h.tp=true;const sc0=e.score,l0=e.lives;run(e,40);
 console.log('stomp: slimes left',e.inst.filter(o=>o.sid==='slime').length,'score +',e.score-sc0,'lives lost',l0-e.lives);
 // walk into slime from the side -> lose life
 sl=e.inst.filter(o=>o.sid==='slime'&&!o.dead).pop();sl.x=1660;tp(e,h,1610,sl.y);h.inv=0;const l1=e.lives;let hitF=-1;for(let i=0;i<30;i++){e.key('right',true);e.step(1);if(process.env.DBG)console.log(i,Math.round(h.x),Math.round(h.y),Math.round(sl.x),Math.round(sl.y),sl.dead,h.inv.toFixed(2));if(e.lives<l1&&hitF<0)hitF=i}e.key('right',false);console.log('side hit: lives',l1,'->',e.lives,'at frame',hitF,'inv now',h.inv.toFixed(2),'slime x',Math.round(sl.x),'hero x',Math.round(h.x));
 // spring at col 27 row 6
 e=fresh();h=e.inst.find(o=>o.sid==='hero');h.x=27*40+20;h.y=150;h.tp=true;run(e,1);let minY=999;for(let i=0;i<80;i++){e.step(1);minY=Math.min(minY,h.y)}console.log('spring: lowest y reached after bounce',Math.round(minY),'(lower = higher jump)');
 // flag -> level 2
 tp(e,h,46*40+20,200);run(e,30);h=e.inst.find(o=>o.sid==='hero');console.log('flag: level',e.level,'map width',e.cols,'hero at',Math.round(h.x),Math.round(h.y),'cam',Math.round(e.camX),'banner',e.banner&&e.banner.s);
 tp(e,h,46*40+20,200);run(e,30);console.log('flag on last level -> state',e.state);
 // slime hitWall turn: put slime next to brick wall
 e=fresh();sl=e.inst.find(o=>o.sid==='slime');const vx0=()=>sl.vx;run(e,400);console.log('slime vx after walking a while (should have turned at least once if it hit something):',sl.vx, 'x',Math.round(sl.x));
},30);
