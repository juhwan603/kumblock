const {JSDOM}=require('jsdom');const fs=require('fs');
const html=fs.readFileSync(require('path').join(__dirname,'../../index.html'),'utf8');
const dom=new JSDOM(html,{runScripts:'dangerously',url:'https://x.test/',pretendToBeVisual:true,beforeParse(w){w.ResizeObserver=class{observe(){}disconnect(){}};w.HTMLDialogElement.prototype.showModal=function(){};w.HTMLDialogElement.prototype.close=function(){};}});
const w=dom.window;w.addEventListener('error',e=>console.log('ERR',e.message));
const d=w.document;
for(const v of ['line','context','ai','decisions','tasks']){w.location.hash=v;w.dispatchEvent(new w.HashChangeEvent('hashchange'));console.log(v,d.querySelector('#view').textContent.replace(/\s+/g,' ').slice(0,140));}
w.location.hash='context';w.dispatchEvent(new w.HashChangeEvent('hashchange'));console.log(d.querySelector('#prompt').textContent.slice(0,600));
w.location.hash='ai';w.dispatchEvent(new w.HashChangeEvent('hashchange'));
d.querySelector('[data-act=verd][data-v=accept]').click();console.log('tabs',d.querySelector('#tabs').textContent);
w.location.hash='line';w.dispatchEvent(new w.HashChangeEvent('hashchange'));console.log('score',d.querySelector('.score').textContent);
d.querySelector('#undo').click();console.log('score after undo',d.querySelector('.score').textContent);
