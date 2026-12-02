const src=require('fs').readFileSync(require('path').join(__dirname,'test13.js'),'utf8');
const head=src.split('\n').slice(0,9).join('\n');
eval(head+`
 let e=fresh(),h=e.inst.find(o=>o.sid==='hero');run(e,30);
 // buffer: drop from 40px above ground, press jump 5 frames before landing
 h.y-=40;h.vy=0;let pressed=false,jumped=false;for(let i=0;i<60;i++){if(!pressed&&h.vy>0&&h.y>255-8){e.key('space',true);pressed=true}e.step(1);if(pressed&&h.vy<-5)jumped=true}e.key('space',false);
 console.log('buffered jump fired:',jumped);
 // coyote: hero at gap edge col 14 (x 560), walk right off and jump 3 frames after leaving ground
 e=fresh();h=e.inst.find(o=>o.sid==='hero');tp(e,h,540,262);run(e,10);e.key('right',true);let off=-1,cj=false;for(let i=0;i<40;i++){e.step(1);if(off<0&&!h.onG)off=i;if(off>=0&&i===off+3){e.key('space',true)}if(off>=0&&h.vy<-5)cj=true}e.key('right',false);
 console.log('left ground at frame',off,'coyote jump fired:',cj);
});`);
