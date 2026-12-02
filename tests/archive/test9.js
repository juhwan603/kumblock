const {JSDOM}=require('jsdom');const fs=require('fs');
const html=fs.readFileSync(require('path').join(__dirname,'../../index.html'),'utf8');let reply=null,prompts=[];
const dom=new JSDOM(html,{runScripts:'dangerously',url:'https://x.test/',pretendToBeVisual:true,beforeParse(w){
 const ctx=new Proxy({},{get:(o,k)=>k==='measureText'?()=>({width:40}):k==='createLinearGradient'?()=>({addColorStop(){}}):(k in o?o[k]:()=>{}),set:(o,k,v)=>{o[k]=v;return true}});
 w.HTMLCanvasElement.prototype.getContext=function(){return ctx};w.HTMLCanvasElement.prototype.toDataURL=()=>'data:,';w.scrollTo=()=>{};w.Element.prototype.scrollIntoView=function(){};
 w.HTMLDialogElement.prototype.showModal=function(){this.open=true;const d=this;if(d.id==='dlg')setTimeout(()=>{d.returnValue='ok';d.close()},5)};w.HTMLDialogElement.prototype.close=function(){this.open=false;this.dispatchEvent(new w.Event('close'))};
 // fake audio
 let played=[];w.__played=played;
 const node=()=>({connect(){},start(){},stop(){},frequency:{setValueAtTime(v){played.push(Math.round(v))},exponentialRampToValueAtTime(){},value:0},gain:{setValueAtTime(){},exponentialRampToValueAtTime(){}},Q:{value:0},type:''});
 w.AudioContext=function(){return {currentTime:0,sampleRate:8000,state:'running',destination:{},createOscillator:node,createGain:node,createBiquadFilter:node,createBufferSource:node,createBuffer:()=>({getChannelData:()=>new Float32Array(10)}),resume(){}}};
 const sample=async()=>({text:''});sample.json=async(p,o)=>{prompts.push(p);return reply(p)};w.claude={use:async n=>n==='sample'?sample:null};
}});
const w=dom.window,d=w.document;w.addEventListener('error',e=>console.log('ERR',e.message,e.error&&e.error.stack.split('\n')[1]));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));const go=h=>{w.location.hash=h;w.dispatchEvent(new w.HashChangeEvent('hashchange'))};
const prog=()=>JSON.parse(w.localStorage.getItem('vibe-station-blocks-v1')).projects.find(p=>p.id===JSON.parse(w.localStorage.getItem('vibe-station-blocks-v1')).cur).prog;
(async()=>{await sleep(30);
 go('new');await sleep(5);d.querySelector('[data-act=wz][data-v=rhythm]').click();d.querySelector('[data-act=wStart]').click();await sleep(10);
 console.log('tips:',d.querySelector('details.tips')?.textContent.replace(/\s+/g,' ').slice(0,90));
 d.querySelector('[data-act=cat][data-v=sd]').click();await sleep(5);
 console.log('sd palette:',[...d.querySelectorAll('.pal .pb')].map(b=>b.textContent).join(' | '));
 console.log('snd box:',d.querySelector('.sndBox').textContent.replace(/\s+/g,' '));
 // play tune preview
 d.querySelector('[data-act=tunePlay]').click();await sleep(20);console.log('played freqs:',w.__played.slice(0,4));
 // new sound
 d.querySelector('[data-act=sfxNew]').click();await sleep(5);console.log('sfx open',d.querySelector('#sfxDlg').open);
 d.querySelector('[data-pre=laser]').click();d.querySelector('[data-w=noise]').click();d.querySelector('#sfRand').click();
 const f0=d.querySelector('#sfF0');f0.value='80';f0.dispatchEvent(new w.Event('input'));
 d.querySelector('#sfName').value='번쩍 소리';d.querySelector('#sfOk').click();await sleep(5);
 let pr=prog();console.log('sounds:',JSON.stringify(pr.sounds));
 // sound option in block select
 d.querySelector('[data-act=selS][data-sid=tile]').click();await sleep(5);
 console.log('sound opts include mine:',[...d.querySelectorAll('select[data-bf=sound] option')].some(o=>o.value.startsWith('u:')),'tune select:',[...d.querySelectorAll('select[data-bf=tune] option')].map(o=>o.textContent).join(','));
 // new tune
 d.querySelector('[data-act=cat][data-v=sd]').click();await sleep(5);
 d.querySelector('[data-act=tuneNew]').click();await sleep(5);
 d.querySelector('[data-tp=march]').click();d.querySelector('#tuneGrid [data-c="0"][data-r="7"]').click();d.querySelector('[data-t="3"]').click();d.querySelector('#tuWave [data-w=square]').click();
 d.querySelector('#tuOk').click();await sleep(5);pr=prog();console.log('tunes:',pr.tunes.map(t=>t.name+':'+t.notes.join('')+' t'+t.tempo+' '+t.w).join(' / '));
 // add music block to stage via palette
 d.querySelector('[data-act=selS][data-sid=stage]').click();await sleep(5);d.querySelector('[data-act=cat][data-v=sd]').click();await sleep(5);
 d.querySelector('[data-act=pal][data-t=music]').click();await sleep(5);pr=prog();console.log('music block:',JSON.stringify(pr.stage.scripts.slice(-1)[0].acts.slice(-1)[0]));
 // engine plays custom sound & music
 const e=new w.VSEngine(d.createElement('canvas'));e.setProg(pr,'');w.__played.length=0;e.reset();e.state='play';e.ac=new w.AudioContext();e.beep('u:'+pr.sounds[0].id);e.act(e.stg,{t:'music',tune:pr.tunes[1].id});e.step(1);console.log('engine played:',w.__played.length>0,'music on:',!!e.music);
 // AI merge: AI adds a new tune and uses it
 reply=p=>{const m=p.match(/## 지금 게임\n(.*)\n/);const g=JSON.parse(m[1]);g.tunes.push({id:'newtune',name:'AI 노래',notes:[0,2,4,7,4,2,0,-1,0,2,4,7,4,2,0,-1],tempo:3,w:'sine'});g.sounds=[];g.stage.scripts.push({id:'newS',ev:{t:'start'},acts:[{id:'newA',t:'music',tune:'newtune'}]});return {explain:'노래를 만들었어요',program:g}};
 const ai=d.querySelector('#aiIn');ai.value='배경 음악 만들어 줘';ai.dispatchEvent(new w.Event('input',{bubbles:true}));d.querySelector('[data-act=aiSend]').click();await sleep(40);
 console.log('chg marks:',[...d.querySelectorAll('.m-chg')].map(x=>x.textContent.replace(/\s+/g,' ').slice(0,40)).join(' / '));console.log('PROP:',d.querySelector('.prop')?.textContent.replace(/\s+/g,' ').slice(0,170));
 d.querySelector('[data-act=pOk]').click();await sleep(5);pr=prog();console.log('after accept sounds',pr.sounds.length,'tunes',pr.tunes.map(t=>t.id).join(','));
 console.log('prompt has px?',/"px"/.test(prompts[0]),'prompt mentions gate:',prompts[0].includes('기둥 문'));
})();
