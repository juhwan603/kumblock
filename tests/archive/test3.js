const {JSDOM}=require('jsdom');const fs=require('fs');
const html=fs.readFileSync(require('path').join(__dirname,'../../index.html'),'utf8');
for(const [W,H] of [[900,250],[400,470]]){
const dom=new JSDOM(html,{runScripts:'dangerously',url:'https://x.test/',pretendToBeVisual:true,beforeParse(w){w.ResizeObserver=class{constructor(cb){this.cb=cb}observe(){this.cb()}disconnect(){}};w.scrollTo=()=>{};Object.defineProperty(w.SVGElement.prototype,'clientWidth',{get(){return W}});Object.defineProperty(w.SVGElement.prototype,'clientHeight',{get(){return H}});}});
const w=dom.window,d=w.document;w.addEventListener('error',e=>console.log('ERR',e.message));
const s=d.querySelector('#mapsvg');console.log(W,'stations',s.querySelectorAll('.stn').length,'texts',[...s.querySelectorAll('text')].map(t=>t.textContent).join('|'));
d.querySelector('[data-act=st][data-i="5"]').dispatchEvent(new w.MouseEvent('click',{bubbles:true}));
console.log(' sel5',d.querySelector('.stepsH h2').textContent,'| open:',d.querySelector('.step.open .stT')?.textContent,'| warn:',d.querySelector('.step.open .warn')?.textContent||'-');
}
