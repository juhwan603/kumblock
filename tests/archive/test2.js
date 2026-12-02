const {JSDOM}=require('jsdom');const fs=require('fs');
const html=fs.readFileSync(require('path').join(__dirname,'../../index.html'),'utf8');
const dom=new JSDOM(html,{runScripts:'dangerously',url:'https://x.test/',pretendToBeVisual:true,beforeParse(w){w.ResizeObserver=class{observe(){}disconnect(){}};w.scrollTo=()=>{};w.Element.prototype.scrollIntoView=function(){};w.HTMLDialogElement.prototype.showModal=function(){this.open=true};w.HTMLDialogElement.prototype.close=function(){this.open=false;this.dispatchEvent(new w.Event('close'))};}});
const w=dom.window;w.addEventListener('error',e=>console.log('ERR',e.message));
const d=w.document;const go=h=>{w.location.hash=h;w.dispatchEvent(new w.HashChangeEvent('hashchange'))};
const txt=()=>d.querySelector('#view').textContent.replace(/\s+/g,' ');
for(const v of ['today','brief','records','help','new']){go(v);console.log(v,'|',txt().slice(0,160));}
go('today');console.log('score',d.querySelector('.score').textContent,'tabs',d.querySelector('#tabs').textContent);
console.log('open step:',d.querySelector('.step.open .stT')?.textContent);
console.log(d.querySelector('.step.open pre')?.textContent.slice(0,200));
d.querySelector('.step.open [data-act=doneStep]').click();
console.log('after done open:',d.querySelector('.step.open .stT')?.textContent, d.querySelector('#stepCount').textContent);
// stuck
d.querySelector('[data-act=stuck]').click();d.querySelector('#sk1').value='메일 보내기';d.querySelector('#skTry [data-skt="3"]').click();
console.log('tip hidden?',d.querySelector('#skTip').hidden, d.querySelector('#skP').textContent.slice(-150));
// new project
go('new');d.querySelector('#nGoal').value='모임 회비 정리 앱';d.querySelector('[data-act=nAi][data-id=claude]').click();d.querySelector('[data-act=startP]').click();
setTimeout(()=>{
console.log('new:',txt().slice(0,200));console.log('count',d.querySelector('#stepCount').textContent, 'open',d.querySelector('.step.open .stT')?.textContent);
d.querySelector('[data-act=st][data-i="3"]').dispatchEvent(new w.MouseEvent('click',{bubbles:true}));
console.log('sel 3:',d.querySelector('.stepsH h2').textContent, d.querySelector('.step.open .warn')?.textContent);
go('records');console.log('rec',txt().slice(0,250));
},50);
