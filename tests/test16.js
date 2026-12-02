const src=require('fs').readFileSync(require('path').join(__dirname,'test13.js'),'utf8');
const head=src.split('\n').slice(0,8).join('\n');
eval(head.replace(/\n$/,'')+`
 const e2=fresh();const ss=e2.inst.filter(o=>o.sid==='slime');console.log('slimes',ss.map(s=>[Math.round(s.x),Math.round(s.y),s.vx,s.w].join('/')).join(' '));
 let hw=0;const of=e2.fire.bind(e2);e2.fire=function(o,t,f){if(t==='hitWall'&&o.sid==='slime')hw++;return of(o,t,f)};
 e2.inst.find(o=>o.sid==="hero").dead=true;for(let i=0;i<700;i++){e2.step(1);if(i%100==0)console.log(i,e2.state,ss.map(s=>Math.round(s.x)+(s.dead?'D':'')+':'+s.vx.toFixed(1)).join(' '),'hitWall',hw,'lives',e2.lives)}
});`.replace(/^/,''));
