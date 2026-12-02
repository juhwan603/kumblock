(function(){
var W=480,H=360,GY=320,INK='#1d1b2f';
var PXC=['','#1d1b2f','#ffffff','#ff5a4e','#ff9f1c','#ffd23f','#2fbf71','#3fa7ff','#8e6cff','#ff7eb6','#a0673a','#8d8aa6','#ffd9b8','#c98b5e','#1f6f43','#1e4fb5'];
var NOTES=[261.63,293.66,329.63,349.23,392,440,493.88,523.25],TEMPO=[.36,.27,.2,.15];
var SFX={coin:{w:'triangle',f0:880,f1:1320,len:.15,rep:1},jump:{w:'triangle',f0:400,f1:800,len:.15,rep:1},hit:{w:'square',f0:200,f1:90,len:.18,rep:1},win:{w:'triangle',f0:523,f1:1046,len:.6,rep:3},laser:{w:'sawtooth',f0:1400,f1:200,len:.2,rep:1},boom:{w:'noise',f0:900,f1:90,len:.55,rep:1},power:{w:'square',f0:300,f1:1200,len:.45,rep:3},pop:{w:'sine',f0:600,f1:1000,len:.07,rep:1},magic:{w:'sine',f0:1200,f1:2200,len:.4,rep:3},bonk:{w:'triangle',f0:180,f1:110,len:.12,rep:1}};
var TS=40,ROWS=9,FLIP={cat:1,dog:1,rabbit:1,penguin:1,dino:1,slime:1,bird:1,fish:1,mole:1,ghost:1,robot:1};
function solidT(c){return c==='g'||c==='b'||c==='j'}
var AC=null;
function ctx(){try{if(!AC){var A=window.AudioContext||window.webkitAudioContext;if(A)AC=new A()}if(AC&&AC.state==='suspended')AC.resume()}catch(e){}return AC}
function sfx(ac,s,vol){if(!ac||!s||E.muted)return;try{var t=ac.currentTime+.01,rep=Math.max(1,Math.min(4,s.rep||1)),seg=Math.max(.03,s.len||.15)/rep,v=(vol||.13)*((s.w==='square'||s.w==='sawtooth')?.6:1);
 for(var r=0;r<rep;r++){var t0=t+r*seg,g=ac.createGain();g.gain.setValueAtTime(v,t0);g.gain.exponentialRampToValueAtTime(.001,t0+seg*.95);g.connect(ac.destination);
  if(s.w==='noise'){var n=Math.ceil(ac.sampleRate*seg),buf=ac.createBuffer(1,n,ac.sampleRate),d=buf.getChannelData(0);for(var i=0;i<n;i++)d[i]=Math.random()*2-1;var src=ac.createBufferSource();src.buffer=buf;var f=ac.createBiquadFilter();f.type='bandpass';f.Q.value=1.2;f.frequency.setValueAtTime(s.f0,t0);f.frequency.exponentialRampToValueAtTime(Math.max(40,s.f1),t0+seg);src.connect(f);f.connect(g);src.start(t0);src.stop(t0+seg)}
  else{var o=ac.createOscillator();o.type=s.w||'triangle';o.frequency.setValueAtTime(Math.max(40,s.f0),t0);o.frequency.exponentialRampToValueAtTime(Math.max(40,s.f1),t0+seg*.9);o.connect(g);o.start(t0);o.stop(t0+seg)}}}catch(e){}}
function playNote(ac,i,t,dur,w,vol){if(!ac||!(i>=0)||E.muted)return;try{var o=ac.createOscillator(),g=ac.createGain();o.type=w||'triangle';o.frequency.setValueAtTime(NOTES[i]||440,t);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol||.1,t+.015);g.gain.exponentialRampToValueAtTime(.0005,t+dur);o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+dur+.02)}catch(e){}}
var ART={};
function artReg(list){(list||[]).forEach(function(a){if(!a||typeof a.px!=='string'||a.px.length!==1024)return;if(ART[a.id]&&ART[a.id].px===a.px)return;
 var c=document.createElement('canvas');c.width=c.height=32;var x=c.getContext('2d'),mnx=32,mny=32,mxx=-1,mxy=-1;
 for(var i=0;i<1024;i++){var v=parseInt(a.px[i],16);if(!v)continue;var px=i%32,py=(i/32)|0;if(x){x.fillStyle=PXC[v];x.fillRect(px,py,1,1)}if(px<mnx)mnx=px;if(px>mxx)mxx=px;if(py<mny)mny=py;if(py>mxy)mxy=py}
 ART[a.id]={px:a.px,c:c,bw:mxx<0?32:mxx-mnx+1,bh:mxy<0?32:mxy-mny+1}})}
function rnd(a,b){return a+Math.random()*(b-a)}
function dims(k,s){if(k&&k.indexOf('art:')===0){var a=ART[k.slice(4)];return a?[s*Math.max(6,a.bw)/32,s*Math.max(6,a.bh)/32]:[s,s]}
 switch(k){case'bar':return[s,s*.28];case'beam':return[s*.28,s];case'cloud':return[s,s*.62];case'gate':return[60,s];case'car':case'tile':return[s*.62,s];case'bird':return[s,s*.8];case'egg':return[s*.8,s];default:return[s,s]}}
function floorY(p){return p&&p.stage&&p.stage.ground?GY:H}
function posXY(pos,k,s,from,ptr,prog,cx,home){var q=posXY0(pos,k,s,from,ptr,prog,home);if(cx&&pos!=='self'&&pos!=='pointer'&&pos!=='home')q[0]+=cx;return q}
function posXY0(pos,k,s,from,ptr,prog,home){var d=dims(k,s),hw=d[0]/2,hh=d[1]/2,gy=floorY(prog)-hh;
 switch(pos){
 case'home':return home?[home[0],home[1]]:[W/2,H/2];
 case'bottom':return[W/2,gy];case'top':return[W/2,hh+8];case'left':return[hw+8,H/2];case'right':return[W-hw-8,H/2];
 case'bottomLeft':return[hw+40,gy];case'bottomRight':return[W+hw,gy];
 case'randTop':return[rnd(hw,W-hw),-hh];case'randRight':return[W+hw,rnd(hh+20,gy)];
 case'randAny':return[rnd(hw+10,W-hw-10),rnd(hh+44,gy-10)];
 case'randEdge':var sd=Math.floor(Math.random()*4);return sd===0?[rnd(0,W),-hh]:sd===1?[W+hw,rnd(0,H)]:sd===2?[rnd(0,W),H+hh]:[-hw,rnd(0,H)];
 case'lane':return[60+120*Math.floor(Math.random()*4),-hh];
 case'self':return from&&!from.stage?[from.x,from.y]:[W/2,H/2];
 case'pointer':return ptr?[ptr.x,ptr.y]:[W/2,H/2];
 default:return[W/2,H/2]}}
function rr(x,a,b,w,h,r){x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()}
function eyes(x,s,y){x.fillStyle=INK;x.beginPath();x.arc(-s*.16,y,s*.065,0,7);x.arc(s*.16,y,s*.065,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(-s*.14,y-s*.025,s*.022,0,7);x.arc(s*.18,y-s*.025,s*.022,0,7);x.fill()}
function smile(x,s,y){x.beginPath();x.arc(0,y,s*.09,.2*Math.PI,.8*Math.PI);x.stroke()}
function starP(x,r){x.beginPath();for(var i=0;i<10;i++){var a=Math.PI/5*i-Math.PI/2,q=i%2?r*.46:r;x.lineTo(Math.cos(a)*q,Math.sin(a)*q)}x.closePath()}
function heartP(x,s){var r=s/2;x.beginPath();x.moveTo(0,r*.8);x.bezierCurveTo(-r*1.3,-r*.1,-r*.55,-r*1.05,0,-r*.35);x.bezierCurveTo(r*.55,-r*1.05,r*1.3,-r*.1,0,r*.8);x.closePath()}
function look(x,k,c,s){
 if(k&&k.indexOf('art:')===0){var ar=ART[k.slice(4)];if(ar){x.save();x.imageSmoothingEnabled=false;x.drawImage(ar.c,-s/2,-s/2,s,s);x.restore();return}k='slime'}
 x.save();x.lineWidth=Math.max(1.5,s*.045);x.strokeStyle=INK;x.lineJoin='round';x.lineCap='round';
 function e(rx,ry,col){x.fillStyle=col||c;x.beginPath();x.ellipse(0,0,rx,ry,0,0,7);x.fill();x.stroke()}
 switch(k){
 case'cat':x.fillStyle=c;[-1,1].forEach(function(d){x.beginPath();x.moveTo(d*s*.42,-s*.08);x.lineTo(d*s*.34,-s*.5);x.lineTo(d*s*.06,-s*.3);x.closePath();x.fill();x.stroke()});e(s*.48,s*.4);eyes(x,s,-s*.04);x.fillStyle='#ff7eb6';x.beginPath();x.arc(0,s*.08,s*.05,0,7);x.fill();break;
 case'dog':e(s*.46,s*.42);x.fillStyle='#6b4a2e';[-1,1].forEach(function(d){x.beginPath();x.ellipse(d*s*.42,-s*.04,s*.12,s*.24,d*.3,0,7);x.fill();x.stroke()});eyes(x,s,-s*.06);x.fillStyle=INK;x.beginPath();x.ellipse(0,s*.1,s*.08,s*.06,0,0,7);x.fill();break;
 case'rabbit':x.fillStyle=c;[-1,1].forEach(function(d){x.beginPath();x.ellipse(d*s*.16,-s*.4,s*.09,s*.25,0,0,7);x.fill();x.stroke()});e(s*.42,s*.36);eyes(x,s,-s*.02);x.fillStyle='#ff7eb6';x.beginPath();x.arc(0,s*.1,s*.045,0,7);x.fill();break;
 case'penguin':e(s*.4,s*.48,INK);x.fillStyle='#fff';x.beginPath();x.ellipse(0,s*.06,s*.29,s*.38,0,0,7);x.fill();eyes(x,s,-s*.12);x.fillStyle='#ff9f1c';x.beginPath();x.moveTo(-s*.07,-s*.02);x.lineTo(s*.07,-s*.02);x.lineTo(0,s*.07);x.closePath();x.fill();break;
 case'dino':x.fillStyle='#1f8f55';for(var i=-2;i<=2;i++){x.beginPath();x.moveTo(i*s*.13-s*.07,-s*.3);x.lineTo(i*s*.13,-s*.5+Math.abs(i)*s*.05);x.lineTo(i*s*.13+s*.07,-s*.3);x.closePath();x.fill();x.stroke()}e(s*.48,s*.38);eyes(x,s,-s*.06);smile(x,s,s*.08);break;
 case'robot':x.beginPath();x.moveTo(0,-s*.38);x.lineTo(0,-s*.52);x.stroke();x.fillStyle='#ffd23f';x.beginPath();x.arc(0,-s*.52,s*.07,0,7);x.fill();x.stroke();x.fillStyle=c;rr(x,-s*.44,-s*.38,s*.88,s*.78,s*.14);x.fill();x.stroke();x.fillStyle='#fff';rr(x,-s*.32,-s*.24,s*.64,s*.42,s*.08);x.fill();x.stroke();x.fillStyle=INK;x.fillRect(-s*.2,-s*.12,s*.1,s*.12);x.fillRect(s*.1,-s*.12,s*.1,s*.12);break;
 case'slime':x.fillStyle=c;x.beginPath();x.moveTo(-s*.48,s*.32);x.bezierCurveTo(-s*.52,-s*.48,s*.52,-s*.48,s*.48,s*.32);x.closePath();x.fill();x.stroke();x.fillStyle='rgba(255,255,255,.55)';x.beginPath();x.ellipse(-s*.22,-s*.16,s*.07,s*.1,-.5,0,7);x.fill();eyes(x,s,0);smile(x,s,s*.12);break;
 case'rocket':x.fillStyle='#ff9f1c';x.beginPath();x.moveTo(-s*.12,s*.3);x.lineTo(0,s*.52);x.lineTo(s*.12,s*.3);x.closePath();x.fill();x.fillStyle='#ff5a4e';[-1,1].forEach(function(d){x.beginPath();x.moveTo(d*s*.16,s*.08);x.lineTo(d*s*.34,s*.34);x.lineTo(d*s*.16,s*.3);x.closePath();x.fill();x.stroke()});x.fillStyle=c;x.beginPath();x.moveTo(0,-s*.5);x.bezierCurveTo(s*.3,-s*.25,s*.24,s*.2,s*.16,s*.32);x.lineTo(-s*.16,s*.32);x.bezierCurveTo(-s*.24,s*.2,-s*.3,-s*.25,0,-s*.5);x.closePath();x.fill();x.stroke();x.fillStyle='#fff';x.beginPath();x.arc(0,-s*.08,s*.1,0,7);x.fill();x.stroke();break;
 case'fish':x.fillStyle=c;x.beginPath();x.moveTo(s*.28,0);x.lineTo(s*.5,-s*.22);x.lineTo(s*.5,s*.22);x.closePath();x.fill();x.stroke();e(s*.38,s*.27);x.fillStyle=INK;x.beginPath();x.arc(-s*.18,-s*.05,s*.06,0,7);x.fill();break;
 case'bird':x.fillStyle='#ff9f1c';x.beginPath();x.moveTo(s*.38,-s*.04);x.lineTo(s*.56,s*.04);x.lineTo(s*.38,s*.12);x.closePath();x.fill();x.stroke();e(s*.44,s*.36);x.fillStyle='rgba(255,255,255,.75)';x.beginPath();x.ellipse(-s*.12,s*.08,s*.2,s*.12,-.3,0,7);x.fill();x.stroke();x.fillStyle='#fff';x.beginPath();x.arc(s*.18,-s*.1,s*.11,0,7);x.fill();x.stroke();x.fillStyle=INK;x.beginPath();x.arc(s*.21,-s*.1,s*.05,0,7);x.fill();break;
 case'ghost':x.fillStyle=c;x.beginPath();x.moveTo(-s*.4,s*.42);x.lineTo(-s*.4,-s*.05);x.bezierCurveTo(-s*.4,-s*.55,s*.4,-s*.55,s*.4,-s*.05);x.lineTo(s*.4,s*.42);for(var j=0;j<4;j++){x.lineTo(s*.4-(j+.5)*s*.2,s*.3);x.lineTo(s*.4-(j+1)*s*.2,s*.42)}x.closePath();x.fill();x.stroke();eyes(x,s,-s*.08);x.fillStyle='#ff7eb6';x.beginPath();x.arc(-s*.24,s*.06,s*.05,0,7);x.arc(s*.24,s*.06,s*.05,0,7);x.fill();break;
 case'car':x.fillStyle=INK;[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(p){x.fillRect(p[0]*s*.31-s*.06,p[1]*s*.28-s*.1,s*.12,s*.2)});x.fillStyle=c;rr(x,-s*.29,-s*.48,s*.58,s*.96,s*.14);x.fill();x.stroke();x.fillStyle='#bfe6ff';rr(x,-s*.2,-s*.3,s*.4,s*.2,s*.05);x.fill();x.stroke();rr(x,-s*.2,s*.16,s*.4,s*.14,s*.05);x.fill();x.stroke();x.fillStyle='#ffd23f';x.fillRect(-s*.24,-s*.47,s*.1,s*.05);x.fillRect(s*.14,-s*.47,s*.1,s*.05);break;
 case'egg':x.fillStyle='#fff6e0';x.beginPath();x.ellipse(0,s*.05,s*.38,s*.46,0,0,7);x.fill();x.stroke();x.fillStyle=c;[[-.15,-.15,.08],[.14,.0,.1],[-.05,.22,.07],[.18,-.25,.05]].forEach(function(p){x.beginPath();x.arc(p[0]*s,p[1]*s,p[2]*s,0,7);x.fill()});break;
 case'gate':x.fillStyle=c;x.fillRect(-28,-s/2-900,56,900);x.fillRect(-28,s/2,56,900);x.strokeRect(-28,-s/2-900,56,900);x.strokeRect(-28,s/2,56,900);x.fillStyle='rgba(0,0,0,.18)';rr(x,-34,-s/2-18,68,18,5);x.fill();x.stroke();rr(x,-34,s/2,68,18,5);x.fill();x.stroke();break;
 case'tile':x.fillStyle=c;rr(x,-s*.3,-s*.5,s*.6,s,s*.1);x.fill();x.stroke();x.fillStyle='rgba(255,255,255,.35)';rr(x,-s*.22,-s*.42,s*.1,s*.84,s*.05);x.fill();break;
 case'mole':e(s*.44,s*.42);x.fillStyle=INK;x.beginPath();x.arc(-s*.14,-s*.1,s*.045,0,7);x.arc(s*.14,-s*.1,s*.045,0,7);x.fill();x.fillStyle='#ff7eb6';x.beginPath();x.ellipse(0,s*.04,s*.1,s*.07,0,0,7);x.fill();x.stroke();break;
 case'star':x.fillStyle=c;starP(x,s*.5);x.fill();x.stroke();break;
 case'coin':e(s*.46,s*.46,c);x.strokeStyle='rgba(0,0,0,.25)';x.beginPath();x.arc(0,0,s*.3,0,7);x.stroke();break;
 case'heart':x.fillStyle=c;heartP(x,s);x.fill();x.stroke();break;
 case'apple':e(s*.44,s*.42);x.beginPath();x.moveTo(0,-s*.4);x.lineTo(s*.04,-s*.52);x.stroke();x.fillStyle='#2fbf71';x.beginPath();x.ellipse(s*.14,-s*.46,s*.11,s*.06,-.4,0,7);x.fill();x.stroke();break;
 case'rock':x.fillStyle=c;x.beginPath();[[-.45,.1],[-.3,-.35],[.1,-.45],[.42,-.2],[.45,.2],[.15,.42],[-.3,.38]].forEach(function(p,i){x[i?'lineTo':'moveTo'](p[0]*s,p[1]*s)});x.closePath();x.fill();x.stroke();break;
 case'box':x.fillStyle=c;rr(x,-s*.45,-s*.45,s*.9,s*.9,s*.1);x.fill();x.stroke();x.globalAlpha=.3;x.beginPath();x.moveTo(-s*.45,-s*.45);x.lineTo(s*.45,s*.45);x.moveTo(s*.45,-s*.45);x.lineTo(-s*.45,s*.45);x.stroke();break;
 case'ball':e(s*.46,s*.46);x.fillStyle='rgba(255,255,255,.6)';x.beginPath();x.arc(-s*.15,-s*.15,s*.1,0,7);x.fill();break;
 case'bar':x.fillStyle=c;rr(x,-s*.5,-s*.14,s,s*.28,s*.14);x.fill();x.stroke();break;
 case'beam':x.fillStyle=c;rr(x,-s*.14,-s*.5,s*.28,s,s*.14);x.fill();x.stroke();break;
 case'cloud':x.fillStyle=c;x.beginPath();x.arc(-s*.22,s*.05,s*.22,0,7);x.arc(s*.22,s*.05,s*.22,0,7);x.arc(0,-s*.1,s*.28,0,7);x.fill();break;
 default:e(s*.45,s*.45);eyes(x,s,0)}
 x.restore()}
var DOTS=[];for(var i=0;i<60;i++)DOTS.push([(i*97.3)%W,(i*53.7+i*i*.7)%H,(i%3)*.6+1]);
function bg(x,b,ground,t){var g,i;
 switch(b){
 case'space':x.fillStyle='#1b1a4a';x.fillRect(0,0,W,H);x.fillStyle='#fff';DOTS.forEach(function(s,i){x.globalAlpha=.55+.45*Math.sin(t*2+i);x.fillRect(s[0],s[1],s[2],s[2])});x.globalAlpha=1;break;
 case'sea':g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#3fa7ff');g.addColorStop(1,'#1446a8');x.fillStyle=g;x.fillRect(0,0,W,H);x.strokeStyle='rgba(255,255,255,.45)';x.lineWidth=2;DOTS.slice(0,18).forEach(function(s,i){var y=(s[1]-t*20*(1+i%3))%H;if(y<0)y+=H;x.beginPath();x.arc(s[0],y,3+i%4,0,7);x.stroke()});break;
 case'forest':x.fillStyle='#bfe8ff';x.fillRect(0,0,W,H);x.fillStyle='#8fd18a';x.beginPath();x.ellipse(120,H,220,110,0,0,7);x.ellipse(380,H,240,90,0,0,7);x.fill();for(i=0;i<9;i++){var tx=i*60+10;x.fillStyle='#2e7d32';x.beginPath();x.moveTo(tx,H-30);x.lineTo(tx+22,H-110-(i%3)*20);x.lineTo(tx+44,H-30);x.fill()}break;
 case'candy':x.fillStyle='#ffd6ea';x.fillRect(0,0,W,H);DOTS.slice(0,30).forEach(function(s,i){x.fillStyle=i%2?'#ffffff':'#ffb3d4';x.beginPath();x.arc(s[0],s[1],6,0,7);x.fill()});break;
 case'snow':x.fillStyle='#dff0ff';x.fillRect(0,0,W,H);x.fillStyle='#fff';DOTS.forEach(function(s,i){var y=(s[1]+t*25*(1+i%2))%H;x.beginPath();x.arc(s[0],y,2+s[2],0,7);x.fill()});break;
 case'city':x.fillStyle='#9fd2ff';x.fillRect(0,0,W,H);for(i=0;i<10;i++){var bh=80+(i*37)%120,bx=i*50;x.fillStyle=i%2?'#4f6072':'#5f7286';x.fillRect(bx,H-bh,44,bh);x.fillStyle='#ffe58a';for(var r=0;r<bh/30-1;r++){x.fillRect(bx+8,H-bh+10+r*30,8,10);x.fillRect(bx+26,H-bh+10+r*30,8,10)}}break;
 case'road':x.fillStyle='#5a9e3e';x.fillRect(0,0,W,H);x.fillStyle='#4b4f5c';x.fillRect(0,0,W,H);x.fillStyle='#e9e9ef';x.fillRect(0,0,6,H);x.fillRect(W-6,0,6,H);x.fillStyle='rgba(255,255,255,.75)';for(i=1;i<4;i++)for(var yy=-60;yy<H;yy+=60){x.fillRect(i*120-3,yy+(t*240)%60,6,30)}break;
 case'concert':x.fillStyle='#1a1440';x.fillRect(0,0,W,H);for(i=0;i<4;i++){x.fillStyle=['rgba(255,90,78,.12)','rgba(63,167,255,.12)','rgba(255,210,63,.12)','rgba(47,191,113,.12)'][i];x.fillRect(i*120+4,0,112,H)}x.fillStyle='rgba(255,255,255,.16)';for(i=1;i<4;i++)x.fillRect(i*120-1,0,2,H);x.fillStyle='rgba(255,210,63,.55)';x.fillRect(0,H-8,W,4);break;
 default:x.fillStyle='#8fd3ff';x.fillRect(0,0,W,H);x.fillStyle='#fff';[[80,70],[300,50],[420,120],[180,140]].forEach(function(c,i){var cx=(c[0]+t*8*(i%2+1))%(W+120)-60;x.beginPath();x.arc(cx,c[1],22,0,7);x.arc(cx+24,c[1]+4,18,0,7);x.arc(cx-24,c[1]+4,16,0,7);x.fill()})}
 if(ground){x.fillStyle={space:'#4a477a',sea:'#e8d39a',forest:'#5b8c3a',candy:'#ff8fc4',snow:'#ffffff',city:'#55606b',sky:'#58b043',road:'#3a3d48',concert:'#2a2160'}[b]||'#58b043';x.fillRect(0,GY,W,H-GY);x.fillStyle='rgba(0,0,0,.18)';x.fillRect(0,GY,W,4)}}
function tileDraw(x,c,px,py,t){
 switch(c){
 case'g':x.fillStyle='#a0673a';x.fillRect(px,py,TS,TS);x.fillStyle='#8a552d';x.fillRect(px+6,py+18,6,6);x.fillRect(px+24,py+28,7,6);x.fillStyle='#4caf50';x.fillRect(px,py,TS,11);x.fillStyle='#69c96d';x.fillRect(px,py,TS,4);x.strokeStyle='rgba(0,0,0,.25)';x.lineWidth=1;x.strokeRect(px+.5,py+.5,TS-1,TS-1);break;
 case'b':x.fillStyle='#d0643a';x.fillRect(px,py,TS,TS);x.strokeStyle='#8f3d1f';x.lineWidth=2;x.beginPath();x.moveTo(px,py+TS/2);x.lineTo(px+TS,py+TS/2);x.moveTo(px+TS/2,py);x.lineTo(px+TS/2,py+TS/2);x.moveTo(px+TS/4,py+TS/2);x.lineTo(px+TS/4,py+TS);x.moveTo(px+TS*.75,py+TS/2);x.lineTo(px+TS*.75,py+TS);x.stroke();x.strokeRect(px+1,py+1,TS-2,TS-2);break;
 case's':x.fillStyle='#c9ccd6';x.strokeStyle=INK;x.lineWidth=1.5;for(var i=0;i<3;i++){x.beginPath();x.moveTo(px+i*TS/3,py+TS);x.lineTo(px+i*TS/3+TS/6,py+TS*.45);x.lineTo(px+(i+1)*TS/3,py+TS);x.closePath();x.fill();x.stroke()}break;
 case'c':var sw=Math.abs(Math.cos(t*4+px*.05));x.fillStyle='#ffd23f';x.strokeStyle='#b8860b';x.lineWidth=2;x.beginPath();x.ellipse(px+TS/2,py+TS/2,TS*.28*Math.max(.15,sw),TS*.28,0,0,7);x.fill();x.stroke();break;
 case'f':x.fillStyle='#ececf3';x.fillRect(px+TS/2-2,py-TS*1.2,4,TS*2.2);x.fillStyle='#ffd23f';x.beginPath();x.arc(px+TS/2,py-TS*1.2,5,0,7);x.fill();x.fillStyle='#ff5a4e';var wv=Math.sin(t*5)*4;x.beginPath();x.moveTo(px+TS/2+2,py-TS*1.1);x.quadraticCurveTo(px+TS*.9,py-TS*1.0+wv,px+TS*1.2,py-TS*.85);x.lineTo(px+TS/2+2,py-TS*.5);x.closePath();x.fill();break;
 case'j':x.fillStyle='#8d8aa6';x.fillRect(px+4,py+TS*.55,TS-8,TS*.45);x.strokeStyle=INK;x.lineWidth=2;x.beginPath();for(var k=0;k<4;k++){x.moveTo(px+8,py+TS*.62+k*4);x.lineTo(px+TS-8,py+TS*.62+k*4)}x.stroke();x.fillStyle='#ff5a4e';x.fillRect(px+2,py+TS*.4,TS-4,8);x.strokeRect(px+2,py+TS*.4,TS-4,8);break}}
var STAGE_OK={spawn:1,score:1,lives:1,faster:1,win:1,lose:1,sound:1,bg:1,shake:1,timer:1,music:1,musicStop:1,note:1,nextLevel:1,chance:1,fx:1};
function hit(a,b){if(b.look==='gate')return gateHit(a,b);if(a.look==='gate')return gateHit(b,a);return Math.abs(a.x-b.x)<(a.w+b.w)*.42&&Math.abs(a.y-b.y)<(a.h+b.h)*.42}
function gateHit(a,g){if(Math.abs(a.x-g.x)>=a.w*.42+28)return false;return a.y-a.h*.4<g.y-g.size/2||a.y+a.h*.4>g.y+g.size/2}
function E(c){var me=this;this.c=c;this.x=c.getContext('2d');c.width=960;c.height=720;this.keys={};this.ptr={x:W/2,y:H/2,down:false};this.state='ready';this.prog=null;this.inst=[];this.raf=0;this.onEvent=null;this.t=0;this.title='';
 function pt(e){var r=c.getBoundingClientRect();return{x:(e.clientX-r.left)/(r.width||1)*W+(me.camX||0),y:(e.clientY-r.top)/(r.height||1)*H}}
 c.addEventListener('pointerdown',function(e){e.preventDefault();var p=pt(e);me.ptr.x=p.x;me.ptr.y=p.y;me.ptr.down=true;try{c.setPointerCapture(e.pointerId)}catch(_){}
  if(me.paused){me.resume();return}if(me.state!=='play'){me.play();return}me.tapAt(p)});
 c.addEventListener('pointermove',function(e){if(!me.ptr.down)return;var p=pt(e);me.ptr.x=p.x;me.ptr.y=p.y});
 c.addEventListener('pointerup',function(){me.ptr.down=false});c.addEventListener('pointercancel',function(){me.ptr.down=false})}
var P=E.prototype;
P.setProg=function(p,title){this.halt();artReg(p&&p.art);this.prog=p;this.title=title||'';this.state='ready';this.reset();this.draw()};
P.halt=function(){if(this.raf)cancelAnimationFrame(this.raf);this.raf=0;this.music=null;this.paused=false};
P.reset=function(){var me=this,p=this.prog;this.score=0;this.lives=p.lives||3;this.mul=1;this.t=0;this.iid=1;this.fired={};this.idx={};this.bgNow=null;this.timer=0;this.timerOn=false;this.shakeT=0;this.music=null;this.noteIx={};
 this.parts=[];this.texts=[];this.banner=null;this.flashT=0;this.level=1;this.juice=p.stage.fx!==false;this.best=null;this.newBest=false;
 function add(sid,a){(a||[]).forEach(function(s){var k=sid+'|'+s.ev.t;(me.idx[k]=me.idx[k]||[]).push(s)})}
 add('stage',p.stage.scripts);p.sprites.forEach(function(sp){add(sp.id,sp.scripts)});
 var all=[p.stage].concat(p.sprites),hasCam=false,lvl=(p.maps||[]).length>1;all.forEach(function(sp){(sp.scripts||[]).forEach(function(s){if(s.ev.t==='levelIs')lvl=true;s.acts.forEach(function(a){if(a.t==='camFollow')hasCam=true;if(a.t==='nextLevel')lvl=true})})});
 this.hasCam=hasCam;this.levelOn=lvl;
 this.stg={iid:0,sid:'stage',x:W/2,y:H/2,w:0,h:0,size:0,tm:{},touch:{},stage:true};
 this.buildLevel()};
P.buildLevel=function(){var me=this,p=this.prog,maps=p.maps||[],m=maps.length?maps[Math.min(this.level,maps.length)-1]:null;
 this.inst=[];this.pending=[];this.camT=null;this.camX=0;
 if(m){this.tiles=m.t.split('');this.cols=m.w;this.worldW=Math.max(W,m.w*TS)}else{this.tiles=null;this.cols=0;this.worldW=W}
 var places=m&&m.places||[],first=null;
 p.sprites.forEach(function(sp){var pl=places.filter(function(q){return q.sid===sp.id});
  if(sp.start){if(pl.length)pl.forEach(function(q){var o=me.mkAt(sp,q.cx*TS+TS/2,q.cy*TS+TS/2,true);if(!first)first=o});else{var o=me.mk(sp,sp.pos,null,true);if(o&&!first&&m)first=o}}
  else pl.forEach(function(q){var o=me.mkAt(sp,q.cx*TS+TS/2,q.cy*TS+TS/2,false);if(o){o.placed=true;me.pending.push(o)}})});
 if(!this.hasCam&&this.worldW>W&&first)this.camT=first;
 if(this.camT)this.camX=Math.max(0,Math.min(this.worldW-W,this.camT.x-W/2))};
P.mkAt=function(sp,x,y,st){var o=this.mk(sp,'center',null,st);if(o){o.x=x;o.y=y;o.hx=x;o.hy=y}return o};
P.def=function(id){for(var i=0;i<this.prog.sprites.length;i++)if(this.prog.sprites[i].id===id)return this.prog.sprites[i]};
P.tune=function(id){var a=this.prog.tunes||[];for(var i=0;i<a.length;i++)if(a[i].id===id)return a[i]};
P.mk=function(sp,pos,from,st){if(this.inst.length>=160)return null;var q=posXY(pos,sp.look,sp.size,from,this.ptr,this.prog,this.camX||0,from&&!from.stage?[from.hx,from.hy]:null),d=dims(sp.look,sp.size);
 var o={iid:this.iid++,sid:sp.id,x:q[0],y:q[1],hx:q[0],hy:q[1],px:q[0],py:q[1],vx:0,vy:0,g:0,size:sp.size,look:sp.look,color:sp.color,w:d[0],h:d[1],bounce:false,clamp:false,wrap:false,plat:false,dead:false,say:'',sayT:0,tm:{},touch:{},st:{},tt:{},wasIn:false,outT:0,start:!!st,onG:false,face:1,mvx:0,born:this.juice&&!st?.15:0,sq:0,inv:0,anim:'',hp:0,hpMax:0};this.inst.push(o);return o};
P.sc=function(o,t){return this.idx[o.sid+'|'+t]||[]};
P.fire=function(o,t,test){var a=this.sc(o,t);for(var i=0;i<a.length;i++){if(this.state!=='play')return;if(!test||test(a[i].ev))this.run(o,a[i].acts)}};
P.all=function(){return[this.stg].concat(this.inst)};
P.play=function(){var me=this;this.halt();if(!this.prog)return;this.reset();this.state='play';this.ac=ctx();this.all().forEach(function(o){me.fire(o,'start')});this.enterLevel();this.banner={s:'시작!',t:.9,m:.9};if(this.onEvent)this.onEvent('play');this.last=performance.now();
 function loop(now){var dt=Math.min(3,Math.max(0,(now-me.last)/16.667));me.last=now;me.step(dt);me.draw();if(me.state==='play')me.raf=requestAnimationFrame(loop);else{me.raf=0;me.music=null}}
 this._loop=loop;this.paused=false;this.raf=requestAnimationFrame(loop)};
P.pause=function(){if(this.state!=='play'||this.paused)return;this.paused=true;if(this.raf)cancelAnimationFrame(this.raf);this.raf=0;this.keys={};this.ptr.down=false;this.draw()};
P.resume=function(){if(!this.paused)return;this.paused=false;if(this.state!=='play')return;this.last=performance.now();this.mNext=0;if(this._loop)this.raf=requestAnimationFrame(this._loop)};
P.enterLevel=function(){var me=this,n=this.level;this.all().forEach(function(o){if(!o.dead)me.fire(o,'levelIs',function(ev){return ev.n===n})});var pend=this.pending;this.pending=[];pend.forEach(function(o){if(!o.dead)me.fire(o,'spawned')})};
P.nextLevel=function(){var me=this,maps=this.prog.maps||[];if(maps.length&&this.level>=maps.length){this.end('win');return}this.level++;
 if(maps.length){this.buildLevel();this.inst.forEach(function(o){if(o.start)me.fire(o,'start')})}
 this.enterLevel();this.banner={s:'레벨 '+this.level+'!',t:1.4,m:1.4};this.beep('power');if(this.juice)this.fx('stars',this.camX+W/2,H/2)};
P.stop=function(){this.halt();this.state='ready';if(this.prog){this.reset();this.draw()}};
P.step=function(dt){var me=this,p=this.prog,sec=dt/60*this.mul,fl=floorY(p),ground=p.stage.ground;this.t+=dt/60;
 this.inst.forEach(function(o){o.px=o.x;o.py=o.y;o.tp=false});
 this.all().forEach(function(o){if(o.dead)return;me.sc(o,'every').forEach(function(s){if(me.state!=='play'||o.dead)return;o.tm[s.id]=(o.tm[s.id]||0)+sec;var lim=Math.max(.1,+s.ev.sec||1);while(o.tm[s.id]>=lim&&!o.dead&&me.state==='play'){o.tm[s.id]-=lim;me.run(o,s.acts)}})});
 this.all().forEach(function(o){if(o.dead)return;me.fire(o,'keyHold',function(ev){return me.keys[ev.key]});me.fire(o,'tick')});
 var plats=this.inst.filter(function(o){return o.plat&&!o.dead}),L=0,R=this.tiles?this.worldW:W,cam=this.camX||0;
 this.inst.forEach(function(o){if(o.dead)return;var hw=o.w/2,hh=o.h/2,wasG=o.onG,prevB=o.y+hh;
  if(o.g>0)o.vy+=o.g*.1*dt;
  o.x+=o.vx*dt*me.mul;o.y+=o.vy*dt*(o.g>0?1:me.mul);
  o.onG=false;
  if(o.g>0&&ground&&o.y+hh>=GY){o.y=GY-hh;if(o.vy>0)o.vy=0;o.onG=true}
  if(o.g>0&&o.vy>=0)for(var i=0;i<plats.length;i++){var q=plats[i];if(q===o)continue;var top=q.y-q.h/2;if(Math.abs(o.x-q.x)<(o.w+q.w)/2*.85&&prevB<=top+6&&o.y+hh>=top){o.y=top-hh;o.vy=0;o.onG=true;break}}
  if(me.tiles&&!o.tp&&o.look!=='gate')me.tileHit(o);
  if(o.bounce){if(o.x-hw<L){o.x=L+hw;o.vx=Math.abs(o.vx)}if(o.x+hw>R){o.x=R-hw;o.vx=-Math.abs(o.vx)}if(o.y-hh<0){o.y=hh;o.vy=Math.abs(o.vy)}}
  if(o.wrap){if(o.x<L-hw)o.x=R+hw;else if(o.x>R+hw)o.x=L-hw}
  if(o.clamp){var cl=me.tiles?0:cam,cr=me.tiles?R:cam+W;o.x=Math.max(cl+hw,Math.min(cr-hw,o.x));o.y=Math.max(hh,Math.min(fl-hh,o.y))}
  if(o.g>0){if(o.onG)o.coy=.1;else if(o.coy>0)o.coy-=dt/60;if(o.jb>0){o.jb-=dt/60;if(o.onG){o.vy=-o.jbn;o.onG=false;o.jb=0;o.coy=0}}}
  if(o.sayT>0)o.sayT-=dt/60;if(o.born>0)o.born-=dt/60;if(o.sq>0)o.sq-=dt/60;if(o.inv>0)o.inv-=dt/60;
  o.mvx=o.x-o.px;if(o.mvx<-.3)o.face=-1;else if(o.mvx>.3)o.face=1;
  if(o.onG&&!wasG){if(me.juice)o.sq=.12;me.fire(o,'land')}
  if(me.tiles)me.tileTouch(o);
  if(o.tp&&me.camT===o)me.camX=Math.max(0,Math.min(me.worldW-W,o.x-W/2));
  var cx0=me.camX||0,inside=o.tp||(o.x+hw>cx0&&o.x-hw<cx0+W&&o.y+hh>0&&o.y-hh<H);
  if(inside){o.wasIn=true;o.outT=0}else{if(o.wasIn){o.wasIn=false;me.fire(o,'edge')}o.outT+=dt/60;if(!o.start&&!o.placed&&o.outT>4)o.dead=true}});
 this.inst.forEach(function(a){if(a.dead)return;var ss=me.sc(a,'stomp');if(!ss.length)return;
  ss.forEach(function(s){me.inst.forEach(function(b){if(b===a||b.dead||b.sid!==s.ev.target)return;
   if(hit(a,b)){if(!a.st[b.iid]&&a.vy>0&&a.py+a.h*.46<=b.y-b.h*.46+12){a.st[b.iid]=1;b.st[a.iid]=1;me.other=b;if(me.state==='play')me.run(a,s.acts);me.other=null}}})})});
 this.inst.forEach(function(a){if(a.dead)return;var ts=me.sc(a,'touch');if(!ts.length)return;
  ts.forEach(function(s){me.inst.forEach(function(b){if(b===a||b.sid!==s.ev.target)return;var k=s.id+':'+b.iid;
   var ov=!b.dead&&!a.dead&&hit(a,b);
   if(ov){if(!a.touch[k]){a.touch[k]=1;if(!a.st[b.iid]&&!(a.inv>0)&&!(b.inv>0)&&me.state==='play'){me.other=b;me.run(a,s.acts);me.other=null}}}else if(a.touch[k])delete a.touch[k]})})});
 this.inst.forEach(function(a){for(var id in a.st){var b=null;for(var i=0;i<me.inst.length;i++)if(me.inst[i].iid==id){b=me.inst[i];break}if(!b||b.dead||!hit(a,b))delete a.st[id]}});
 if(this.camT&&!this.camT.dead){var tg=Math.max(0,Math.min(this.worldW-W,this.camT.x-W/2));this.camX+=(tg-this.camX)*Math.min(1,.15*dt)}
 if(this.flashT>0)this.flashT-=dt/60;if(this.banner){this.banner.t-=dt/60;if(this.banner.t<=0)this.banner=null}
 for(var pi=this.parts.length-1;pi>=0;pi--){var pp=this.parts[pi];pp.x+=pp.vx*dt;pp.y+=pp.vy*dt;if(pp.gr)pp.vy+=pp.gr*dt;pp.l-=dt/60;if(pp.rot!=null)pp.rot+=.1*dt;if(pp.l<=0)this.parts.splice(pi,1)}
 for(var ti=this.texts.length-1;ti>=0;ti--){var tt=this.texts[ti];tt.y-=.8*dt;tt.l-=dt/60;if(tt.l<=0)this.texts.splice(ti,1)}
 if(this.timerOn&&this.state==='play'){this.timer-=dt/60;if(this.timer<=0){this.timer=0;this.timerOn=false;this.all().forEach(function(o){if(!o.dead)me.fire(o,'timeUp')})}}
 if(this.shakeT>0)this.shakeT-=dt/60;
 if(this.music&&this.ac&&this.state==='play'){var tu=this.music,sd=TEMPO[(tu.tempo||2)-1]||.27,now=this.ac.currentTime;if(!this.mNext||this.mNext<now)this.mNext=now+.05;while(this.mNext<now+.25){var nn=tu.notes[this.mStep%16];if(nn>=0)playNote(this.ac,nn,this.mNext,sd*.9,tu.w,.05);this.mNext+=sd;this.mStep++}}
 this.inst=this.inst.filter(function(o){return!o.dead})};
P.tAt=function(cx,cy){if(cy<0||cy>=ROWS)return'.';if(cx<0||cx>=this.cols)return'b';return this.tiles[cy*this.cols+cx]};
P.solidR=function(x,y,hw,hh){var c0=Math.floor((x-hw)/TS),c1=Math.floor((x+hw)/TS),r0=Math.floor((y-hh)/TS),r1=Math.floor((y+hh)/TS),res=null;
 for(var r=r0;r<=r1;r++)for(var c=c0;c<=c1;c++){if(solidT(this.tAt(c,r))){if(!res)res={c0:c,c1:c,r0:r,r1:r};else{res.c0=Math.min(res.c0,c);res.c1=Math.max(res.c1,c);res.r0=Math.min(res.r0,r);res.r1=Math.max(res.r1,r)}}}return res};
P.tileHit=function(o){var hw=o.w*.42,hh=o.h*.46,px=o.px,py=o.py,nx=o.x,ny=o.y,n=Math.max(1,Math.ceil(Math.max(Math.abs(nx-px),Math.abs(ny-py))/16)),cx=px,cy=py,hx=false,hy=false,land=false;
 if(this.solidR(px,py,hw,hh)){var k=2;while(k<=90&&this.solidR(px,py-k,hw,hh))k+=2;if(k>90)return;py-=k;ny-=k;o.py=py;cy=py;if(o.vy>0)o.vy=0}
 for(var i=1;i<=n;i++){var tx=px+(nx-px)*i/n,ty=py+(ny-py)*i/n,r=this.solidR(tx,cy,hw,hh);
  if(r){if(tx>cx)tx=r.c0*TS-hw-.01;else if(tx<cx)tx=(r.c1+1)*TS+hw+.01;hx=true}cx=tx;
  r=this.solidR(cx,ty,hw,hh);if(r){if(ty>cy){ty=r.r0*TS-hh-.01;land=true}else if(ty<cy)ty=(r.r1+1)*TS+hh+.01;hy=true}cy=ty;
  if(hx&&hy)break}
 o.x=cx;o.y=cy;
 if(hy){if(land){if(o.vy>0)o.vy=0;if(o.g>0){o.onG=true;var ft=this.tAt(Math.floor(cx/TS),Math.floor((cy+hh+2)/TS));if(ft==='j'){o.vy=-22;o.onG=false;this.beep('jump');if(this.juice)this.fx('pop',cx,cy+hh)}}}else if(o.vy<0)o.vy=0}
 if(hx||(hy&&(!land||!(o.g>0))))this.fire(o,'hitWall')};
P.tileTouch=function(o){var hw=o.w*.42+2,hh=o.h*.46+2,c0=Math.floor((o.x-hw)/TS),c1=Math.floor((o.x+hw)/TS),r0=Math.max(0,Math.floor((o.y-hh)/TS)),r1=Math.min(ROWS-1,Math.floor((o.y+hh)/TS)),cur={},me=this;
 for(var r=r0;r<=r1;r++)for(var c=Math.max(0,c0);c<=Math.min(this.cols-1,c1);c++){var ch=this.tiles[r*this.cols+c];if(ch==='c'||ch==='s'||ch==='f'){var k=r*this.cols+c;cur[k]=1;if(!o.tt[k]){this.tileK=k;this.fire(o,'touchTile',function(ev){return ev.tile===ch});this.tileK=null}}}
 o.tt=cur};
P.fx=function(k,x,y){var A=this.parts,i,a,sp,C=['#ff5a4e','#ffd23f','#2fbf71','#3fa7ff','#ff7eb6','#8e6cff'];
 switch(k){
 case'sparkle':for(i=0;i<12;i++){a=i/12*6.283;A.push({x:x,y:y,vx:Math.cos(a)*3,vy:Math.sin(a)*3,l:.5,m:.5,c:i%2?'#ffd23f':'#fff',s:5,sh:'s'})}break;
 case'boom':for(i=0;i<16;i++){a=Math.random()*6.283;sp=1+Math.random()*3;A.push({x:x,y:y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,l:.6,m:.6,c:i%3?'#b9b6cc':'#ff9f1c',s:6+Math.random()*7,sh:'c',gr:-.03})}break;
 case'hearts':for(i=0;i<6;i++)A.push({x:x+(Math.random()-.5)*30,y:y,vx:(Math.random()-.5),vy:-1.5-Math.random(),l:1,m:1,c:'#ff5a4e',s:11,sh:'h'});break;
 case'stars':for(i=0;i<18;i++){a=Math.random()*6.283;sp=1+Math.random()*4;A.push({x:x,y:y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,l:.7,m:.7,c:C[i%6],s:4,sh:'c'})}break;
 case'confetti':for(i=0;i<70;i++)A.push({x:(this.camX||0)+Math.random()*W,y:-10-Math.random()*90,vx:(Math.random()-.5)*1.5,vy:1.4+Math.random()*2,l:2.6,m:2.6,c:C[i%6],s:7,sh:'r',rot:Math.random()*6});break;
 case'pop':for(i=0;i<8;i++){a=i/8*6.283;A.push({x:x,y:y,vx:Math.cos(a)*2.2,vy:Math.sin(a)*2.2,l:.3,m:.3,c:'#ffffff',s:5,sh:'c'})}break}
 if(A.length>420)A.splice(0,A.length-420)};
P.run=function(o,acts){for(var i=0;i<acts.length;i++){if(this.state!=='play'||(o.dead&&!o.stage))return;if(acts[i].t==='chance'){if(Math.random()*100>=(+acts[i].n||0))return;continue}this.act(o,acts[i])}};
P.act=function(o,a){var n=+a.n||0,dx={left:-1,right:1}[a.dir]||0,dy={up:-1,down:1}[a.dir]||0,d,me=this;
 if(o.stage&&!STAGE_OK[a.t])return;
 switch(a.t){
 case'move':o.x+=dx*n;o.y+=dy*n;break;
 case'speed':if(dx)o.vx=dx*n;if(dy)o.vy=dy*n;break;
 case'stop':o.vx=0;o.vy=0;break;
 case'jump':if(!o.g)o.g=6;if(o.onG||o.coy>0||o.y+o.h/2>=floorY(this.prog)-1){o.vy=-n;o.onG=false;o.coy=0;o.jb=0}else{o.jb=.14;o.jbn=n}break;
 case'flap':if(!o.g)o.g=5;o.vy=-n;o.onG=false;break;
 case'gravity':o.g=Math.max(0,n);break;
 case'goto':d=posXY(a.pos,o.look,o.size,o,this.ptr,this.prog,this.camX||0,[o.hx,o.hy]);o.x=d[0];o.y=d[1];o.tp=true;o.vx=a.pos==='home'?0:o.vx;o.vy=a.pos==='home'?0:o.vy;break;
 case'follow':if(this.ptr.down){o.x+=(this.ptr.x-o.x)*.25;if(a.axis==='xy')o.y+=(this.ptr.y-o.y)*.25}break;
 case'chase':{var best=null,bd=1e9;this.inst.forEach(function(b){if(b===o||b.dead||b.sid!==a.target)return;var dd=(b.x-o.x)*(b.x-o.x)+(b.y-o.y)*(b.y-o.y);if(dd<bd){bd=dd;best=b}});if(best&&bd>1){var L=Math.sqrt(bd),st=Math.min(L,n*this.mul);o.x+=(best.x-o.x)/L*st;o.y+=(best.y-o.y)/L*st}break}
 case'bounce':o.bounce=true;break;
 case'clamp':o.clamp=true;break;
 case'wrap':o.wrap=true;break;
 case'platform':o.plat=true;break;
 case'spawn':var sp=this.def(a.target);if(sp){var c=this.mk(sp,a.pos,o,false);if(c)this.fire(c,'spawned')}break;
 case'hide':if(this.juice&&!o.dead)this.fx('pop',o.x,o.y);o.dead=true;break;
 case'hideOther':var ob=this.other;if(ob&&!ob.dead){if(this.juice)this.fx('pop',ob.x,ob.y);ob.dead=true}break;
 case'turn':o.vx=-o.vx;o.vy=-o.vy;o.face=-o.face;break;
 case'camFollow':this.camT=o;break;
 case'fx':this.fx(a.fx,o.stage?(this.camX||0)+W/2:o.x,o.stage?H/2:o.y);break;
 case'anim':o.anim=a.anim==='none'?'':a.anim;break;
 case'shield':o.inv=Math.max(.1,+a.sec||1);break;
 case'removeTile':if(this.tiles&&this.tileK!=null)this.tiles[this.tileK]='.';break;
 case'nextLevel':this.nextLevel();break;
 case'hpSet':o.hp=o.hpMax=Math.max(1,n);o.hpDead=false;break;
 case'hpAdd':if(o.hpMax){o.hp=Math.min(o.hpMax,o.hp+n);if(o.hp<=0&&!o.hpDead){o.hp=0;o.hpDead=true;this.fire(o,'hpZero')}}break;
 case'say':o.say=String(a.text||'').slice(0,30);o.sayT=+a.sec||2;break;
 case'size':o.size=Math.max(10,Math.min(200,n));d=dims(o.look,o.size);o.w=d[0];o.h=d[1];break;
 case'grow':o.size=Math.max(10,Math.min(200,o.size+n));d=dims(o.look,o.size);o.w=d[0];o.h=d[1];break;
 case'color':o.color=a.color;break;
 case'look':o.look=a.look;d=dims(o.look,o.size);o.w=d[0];o.h=d[1];break;
 case'bg':this.bgNow=a.bg;break;
 case'shake':this.shakeT=.35;break;
 case'timer':this.timer=Math.max(1,n);this.timerOn=true;break;
 case'score':if(this.juice&&n>0){var tx=o.stage?(this.camX||0)+64:o.x,ty=o.stage?44:o.y-o.h/2;this.texts.push({x:tx,y:ty,s:'+'+n,l:.8});if(!o.stage)this.fx('sparkle',o.x,o.y)}this.addScore(n);break;
 case'lives':if(this.juice&&n<0){this.flashT=.25;this.shakeT=Math.max(this.shakeT,.25)}if(this.juice&&n>0&&!o.stage)this.fx('hearts',o.x,o.y);this.lives+=n;if(this.lives<=0){this.lives=0;this.end('lose')}break;
 case'faster':this.mul*=1+n/100;break;
 case'win':this.end('win');break;
 case'lose':this.end('lose');break;
 case'sound':this.beep(a.sound);break;
 case'music':{var tu=this.tune(a.tune);if(tu){this.music=tu;this.mStep=0;this.mNext=0}break}
 case'musicStop':this.music=null;break;
 case'note':{var t2=this.tune(a.tune);if(t2&&this.ac){var ix=this.noteIx[t2.id]||0;for(var k=0;k<16;k++){var nn=t2.notes[(ix+k)%16];if(nn>=0){playNote(this.ac,nn,this.ac.currentTime+.01,(TEMPO[(t2.tempo||2)-1]||.27)*1.4,t2.w,.12);this.noteIx[t2.id]=(ix+k+1)%16;break}}}break}}};
P.addScore=function(n){var me=this,old=this.score;this.score+=n;if(n<=0)return;
 this.all().forEach(function(o){me.sc(o,'scoreIs').forEach(function(s){var k=s.id+':'+o.iid;if(!me.fired[k]&&old<s.ev.n&&me.score>=s.ev.n){me.fired[k]=1;if(me.state==='play')me.run(o,s.acts)}})})};
P.end=function(r){if(this.state!=='play')return;this.state=r;this.music=null;this.beep(r==='win'?'win':'hit');if(r==='win'&&this.juice)this.fx('confetti');
 try{var key='kumblock-best:'+(this.title||'game'),b=+(localStorage.getItem(key)||0);this.best=Math.max(b,this.score);this.newBest=this.score>b&&this.score>0;if(this.newBest)localStorage.setItem(key,String(this.score))}catch(e){this.best=null}
 if(this.onEvent)this.onEvent(r);var me=this;if(this.juice&&r==='win'){var k2=0,lp=function(){if(me.state!==r||k2++>150)return;me.step(1);me.draw();requestAnimationFrame(lp)};requestAnimationFrame(lp)}};
P.tapAt=function(p){var me=this;this.all().forEach(function(o){if(!o.dead)me.fire(o,'tap')});
 for(var i=this.inst.length-1;i>=0;i--){var o=this.inst[i];if(!o.dead&&o.look!=='gate'&&Math.abs(p.x-o.x)<o.w*.6&&Math.abs(p.y-o.y)<o.h*.6){this.fire(o,'clicked');break}}};
P.key=function(k,down){if(!k)return;var me=this,was=this.keys[k];this.keys[k]=down;if(down&&!was&&this.state==='play')this.all().forEach(function(o){if(!o.dead)me.fire(o,'keyPress',function(ev){return ev.key===k})})};
P.beep=function(k){var s=SFX[k];if(!s&&k&&k.indexOf('u:')===0){var a=this.prog&&this.prog.sounds||[];for(var i=0;i<a.length;i++)if('u:'+a[i].id===k)s=a[i]}sfx(this.ac,s)};
P.draw=function(){var x=this.x,p=this.prog,me=this;if(!x)return;x.setTransform(2,0,0,2,0,0);
 if(!p){x.fillStyle=INK;x.fillRect(0,0,W,H);return}
 var cam=this.camX||0,sx=0,sy=0;if(this.shakeT>0){sx=(Math.random()-.5)*10;sy=(Math.random()-.5)*10}
 x.translate(sx,sy);
 var bgk=this.bgNow||p.stage.bg;
 if(this.worldW>W){var off=(cam*.3)%W;x.save();x.translate(-off,0);bg(x,bgk,false,this.t);x.translate(W,0);bg(x,bgk,false,this.t);x.restore();if(p.stage.ground)bg2ground(x,bgk)}else bg(x,bgk,p.stage.ground,this.t);
 x.save();x.translate(-cam,0);
 if(this.tiles){var c0=Math.max(0,Math.floor(cam/TS)-1),c1=Math.min(this.cols-1,Math.ceil((cam+W)/TS)+1);for(var r=0;r<ROWS;r++)for(var c=c0;c<=c1;c++){var ch=this.tiles[r*this.cols+c];if(ch!=='.')tileDraw(x,ch,c*TS,r*TS,this.t)}}
 this.inst.forEach(function(o){x.save();x.translate(o.x,o.y);var sc=1;if(o.born>0)sc=1-o.born/.15*.6;
  switch(o.anim){case'bob':x.translate(0,Math.sin(me.t*3+o.iid)*4);break;case'hop':x.translate(0,-Math.abs(Math.sin(me.t*6+o.iid))*9);break;case'spin':x.rotate(me.t*4);break;case'pulse':sc*=1+Math.sin(me.t*7)*.09;break}
  if(me.juice&&o.onG&&Math.abs(o.mvx)>.4&&o.g>0)x.rotate(Math.sin(me.t*18)*.07);
  var qx=1,qy=1;if(o.sq>0){qy=1-o.sq*1.6;qx=1+o.sq*1.2;x.translate(0,o.h*(1-qy)/2)}
  var fl=(FLIP[o.look]||(o.look&&o.look.indexOf('art:')===0))?(o.look==='fish'?-o.face:o.face):1;
  x.scale(sc*qx*fl,sc*qy);if(o.inv>0&&Math.floor(me.t*12)%2)x.globalAlpha=.35;
  look(x,o.look,o.color,o.size);x.restore();
  if(o.hpMax){var bw=Math.max(36,o.w),by=o.y-o.h/2-12;if(by<6)by=Math.min(H-14,o.y+o.h/2+6);x.fillStyle='rgba(0,0,0,.5)';rr(x,o.x-bw/2-2,by-2,bw+4,10,5);x.fill();x.fillStyle=o.hp/o.hpMax>.3?'#2fbf71':'#ff5a4e';if(o.hp>0){rr(x,o.x-bw/2,by,bw*o.hp/o.hpMax,6,3);x.fill()}}});
 this.parts.forEach(function(q){x.globalAlpha=Math.max(0,q.l/q.m);x.fillStyle=q.c;
  if(q.sh==='s'){x.save();x.translate(q.x,q.y);starP(x,q.s);x.fill();x.restore()}else if(q.sh==='h'){x.save();x.translate(q.x,q.y);heartP(x,q.s);x.fill();x.restore()}else if(q.sh==='r'){x.save();x.translate(q.x,q.y);x.rotate(q.rot||0);x.fillRect(-q.s/2,-q.s/4,q.s,q.s/2);x.restore()}else{x.beginPath();x.arc(q.x,q.y,q.s*(q.gr?(1.4-q.l/q.m*.6):1),0,7);x.fill()}});
 x.globalAlpha=1;x.textAlign='center';x.textBaseline='middle';
 x.font='bold 18px sans-serif';this.texts.forEach(function(q){x.globalAlpha=Math.max(0,q.l/.8);x.lineWidth=4;x.strokeStyle=INK;x.strokeText(q.s,q.x,q.y);x.fillStyle='#ffd23f';x.fillText(q.s,q.x,q.y)});x.globalAlpha=1;
 x.font='bold 15px sans-serif';
 this.inst.forEach(function(o){if(o.say&&o.sayT>0){var tw=x.measureText(o.say).width+20,bx=Math.max(cam+4,Math.min(cam+W-tw-4,o.x-tw/2)),by=Math.max(4,o.y-o.h/2-40);x.fillStyle='#fff';x.strokeStyle=INK;x.lineWidth=2;rr(x,bx,by,tw,28,12);x.fill();x.stroke();x.fillStyle=INK;x.fillText(o.say,bx+tw/2,by+14)}});
 x.restore();
 x.setTransform(2,0,0,2,0,0);
 if(this.flashT>0){x.fillStyle='rgba(255,90,78,'+(this.flashT*1.4)+')';x.fillRect(0,0,W,H)}
 x.textBaseline='middle';
 if(this.state!=='ready'){x.textAlign='left';x.fillStyle='rgba(0,0,0,.45)';rr(x,8,8,112,30,15);x.fill();x.fillStyle='#fff';x.font='bold 17px sans-serif';x.fillText('점수 '+this.score,20,24);
  if(this.levelOn){x.fillStyle='rgba(0,0,0,.45)';rr(x,8,44,92,28,14);x.fill();x.fillStyle='#ffd23f';x.font='bold 15px sans-serif';x.fillText('레벨 '+this.level,20,58)}
  for(var i=0;i<Math.min(9,this.lives);i++){x.save();x.translate(W-20-i*24,23);x.fillStyle='#ff5a4e';x.lineWidth=1.5;x.strokeStyle=INK;heartP(x,18);x.fill();x.stroke();x.restore()}
  if(this.timerOn||this.timer>0){x.textAlign='center';x.fillStyle=this.timer<=5?'rgba(255,90,78,.9)':'rgba(0,0,0,.45)';rr(x,W/2-62,8,124,30,15);x.fill();x.fillStyle='#fff';x.font='bold 17px sans-serif';x.fillText('남은 시간 '+Math.ceil(this.timer),W/2,24)}}
 x.textAlign='center';
 if(this.banner&&this.state==='play'){var a=Math.min(1,this.banner.t/.3),k=1+(1-Math.min(1,(this.banner.m-this.banner.t)/.25))*.4;x.save();x.globalAlpha=a;x.translate(W/2,H/2-20);x.scale(k,k);x.font='bold 44px sans-serif';x.lineWidth=8;x.strokeStyle=INK;x.strokeText(this.banner.s,0,0);x.fillStyle='#ffd23f';x.fillText(this.banner.s,0,0);x.restore()}
 if(this.paused){x.textAlign='center';x.textBaseline='middle';x.fillStyle='rgba(29,27,47,.55)';x.fillRect(0,0,W,H);x.fillStyle='#fff';x.font='bold 34px sans-serif';x.fillText('잠깐 멈춤',W/2,H/2-10);x.font='bold 18px sans-serif';x.fillStyle='#ffd23f';x.fillText('누르면 이어서 해요',W/2,H/2+24)}
 if(this.state==='ready'&&!this.snapMode){x.fillStyle='rgba(29,27,47,.72)';rr(x,W/2-110,H-66,220,46,23);x.fill();x.fillStyle='#ffd23f';x.font='bold 19px sans-serif';x.fillText('▶ 눌러서 시작!',W/2,H-43);
  if(this.title){x.font='bold 26px sans-serif';x.lineWidth=6;x.strokeStyle=INK;x.strokeText(this.title,W/2,40);x.fillStyle='#fff';x.fillText(this.title,W/2,40)}}
 if(this.state==='win'||this.state==='lose'){x.fillStyle='rgba(29,27,47,.6)';x.fillRect(0,0,W,H);x.font='bold 46px sans-serif';x.fillStyle=this.state==='win'?'#ffd23f':'#ff5a4e';x.fillText(this.state==='win'?'이겼다!':'게임 끝',W/2,H/2-40);x.font='bold 22px sans-serif';x.fillStyle='#fff';x.fillText('점수 '+this.score,W/2,H/2+4);
  if(this.best!=null){x.font='bold 16px sans-serif';x.fillStyle=this.newBest?'#ffd23f':'#cfd3ff';x.fillText(this.newBest?'새 기록!':'최고 점수 '+this.best,W/2,H/2+34)}
  x.font='bold 16px sans-serif';x.fillStyle='#cfd3ff';x.fillText('화면을 누르면 다시 해요',W/2,H/2+64)}
 if(this.state!=='play'&&this.parts.length){x.save();x.translate(-cam,0);this.parts.forEach(function(q){if(q.sh!=='r')return;x.globalAlpha=Math.max(0,q.l/q.m);x.fillStyle=q.c;x.save();x.translate(q.x,q.y);x.rotate(q.rot||0);x.fillRect(-q.s/2,-q.s/4,q.s,q.s/2);x.restore()});x.restore();x.globalAlpha=1}};
function bg2ground(x,b){x.fillStyle={space:'#4a477a',sea:'#e8d39a',forest:'#5b8c3a',candy:'#ff8fc4',snow:'#ffffff',city:'#55606b',sky:'#58b043',road:'#3a3d48',concert:'#2a2160'}[b]||'#58b043';x.fillRect(0,GY,W,H-GY);x.fillStyle='rgba(0,0,0,.18)';x.fillRect(0,GY,W,4)}
E.drawLook=function(x,k,c,s){look(x,k,c,s)};
E.PXC=PXC;E.setArt=artReg;E.artKey=function(id){return ART[id]?ART[id].px:''};
E.tileDraw=tileDraw;E.TS=TS;E.NOTES=NOTES;E.TEMPO=TEMPO;E.SFX=SFX;E.ctx=ctx;E.sfx=sfx;E.playNote=playNote;
E.snap=function(prog,title){var c=document.createElement('canvas'),e=new E(c);e.snapMode=true;e.setProg(prog,title);var mu=E.muted;try{E.muted=true;e.state='play';e.all().forEach(function(o){e.fire(o,'start')});e.enterLevel();for(var i=0;i<200&&e.state==='play';i++)e.step(1);e.state='ready';e.parts=[];e.texts=[];e.banner=null;e.flashT=0;e.shakeT=0;e.draw()}catch(_){e.state='ready'}E.muted=mu;try{return c.toDataURL('image/jpeg',.72)}catch(_){return''}};
E.keysUsed=function(p){var k={};function sc(a){(a||[]).forEach(function(s){if(s.ev.t==='keyHold'||s.ev.t==='keyPress')k[s.ev.key]=1})}sc(p.stage.scripts);p.sprites.forEach(function(sp){sc(sp.scripts)});return['left','up','down','right','space'].filter(function(x){return k[x]})};
E.KEYMAP={ArrowLeft:'left',ArrowRight:'right',ArrowUp:'up',ArrowDown:'down',' ':'space',Spacebar:'space'};
E.bindKeys=function(e,skip){
 window.addEventListener('keydown',function(ev){var k=E.KEYMAP[ev.key];if(!k||(skip&&skip(ev)))return;
  if(e.paused){ev.preventDefault();if(k==='space')e.resume();return}
  if(e.state==='play'){ev.preventDefault();e.key(k,true)}else if(k==='space'&&(ev.target===document.body||ev.target===e.c)){ev.preventDefault();e.play()}});
 window.addEventListener('keyup',function(ev){var k=E.KEYMAP[ev.key];if(k)e.key(k,false)})};
E.touchPad=function(e,el,prog){var L={left:'←',right:'→',up:'↑',down:'↓',space:'스페이스'};el.innerHTML='';
 E.keysUsed(prog).forEach(function(k){var b=document.createElement('button');b.type='button';b.textContent=L[k];b.setAttribute('aria-label',L[k]+' 키');
  function on(ev){ev.preventDefault();e.key(k,true)}function off(ev){ev.preventDefault();e.key(k,false)}
  b.addEventListener('pointerdown',on);b.addEventListener('pointerup',off);b.addEventListener('pointerleave',off);b.addEventListener('pointercancel',off);el.appendChild(b)})};
window.VSEngine=E;
})();
