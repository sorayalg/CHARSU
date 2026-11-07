import fs from 'node:fs';import path from 'node:path';import assert from 'node:assert/strict';import {spawn} from 'node:child_process';
const folder=process.argv[2],first=path.join(folder,'shop-en.html');const browser=spawn('C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',['--headless','--no-sandbox','--disable-gpu','--allow-file-access-from-files','--no-first-run','--remote-debugging-port=9240',`--user-data-dir=${path.join(folder,'browser')}`,'--window-size=1400,1000',`file:///${first.replaceAll('\\','/')}`],{stdio:'ignore',windowsHide:true});const delay=ms=>new Promise(r=>setTimeout(r,ms));let ws;
try {let targets;for(let i=0;i<40;i++){try{targets=await(await fetch('http://127.0.0.1:9240/json')).json();if(targets.some(t=>t.type==='page'))break;}catch{}await delay(250)}await delay(1500);targets=await(await fetch('http://127.0.0.1:9240/json')).json();ws=new WebSocket(targets.find(t=>t.type==='page'&&t.url.startsWith('file:')).webSocketDebuggerUrl);await new Promise((r,j)=>{ws.onopen=r;ws.onerror=j});let id=0;const pending=new Map();ws.onmessage=e=>{const m=JSON.parse(e.data);if(pending.has(m.id)){pending.get(m.id)(m);pending.delete(m.id)}};const call=(method,params={})=>new Promise(r=>{const n=++id;pending.set(n,r);ws.send(JSON.stringify({id:n,method,params}))});const evaluate=async expression=>{const r=await call('Runtime.evaluate',{expression,returnByValue:true});if(r.result.exceptionDetails)throw Error(JSON.stringify(r.result.exceptionDetails));return r.result.result.value};
const pages=['landing','shop','product','cart','checkout','profile','contact','orders','email','password','receipt','login','signup','reset'];const issues=[];let checks=0;
for(const width of [1400,850,390]){await call('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:width===390});for(const lang of ['en','fa'])for(const page of pages){await call('Page.navigate',{url:`file:///${path.join(folder,page+'-'+lang+'.html').replaceAll('\\','/')}`});await delay(250);for(let i=0;i<15;i++){if(await evaluate("Boolean(document.querySelector('.site-rail')&&document.querySelector('main'))"))break;await delay(100)}await evaluate("document.documentElement.style.scrollBehavior='auto'");const initial=JSON.parse(await evaluate("JSON.stringify({railCount:document.querySelectorAll('.site-rail').length,oldRail:document.querySelectorAll('.shop-icon-rail').length,overflow:document.documentElement.scrollWidth>innerWidth+1,footerOutside:!document.querySelector('.site-workspace').contains(document.querySelector('.charsu-footer'))})"));if(initial.railCount!==1||initial.oldRail||initial.overflow||!initial.footerOutside)issues.push({width,lang,page,...initial});
for(const position of ['0',"document.querySelector('.charsu-footer').getBoundingClientRect().top+scrollY-200",'document.documentElement.scrollHeight']){await evaluate('scrollTo(0,'+position+')');await delay(80);const geometry=JSON.parse(await evaluate("JSON.stringify({railBottom:document.querySelector('.site-rail').getBoundingClientRect().bottom,footerTop:document.querySelector('.charsu-footer').getBoundingClientRect().top})"));if(geometry.railBottom>geometry.footerTop+1)issues.push({width,lang,page,overlap:geometry});checks++;}
if(lang==='fa'&&['shop','profile','checkout','email','landing'].includes(page)&&width!==850){await evaluate('scrollTo(0,0)');await delay(120);const shot=await call('Page.captureScreenshot',{format:'png',captureBeyondViewport:true});fs.writeFileSync(path.join(folder,`${page}-${width}.png`),Buffer.from(shot.result.data,'base64'));}
}console.log('Checked width',width)}

for(const width of [1400,390]) {
 await call('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:width===390});
 await call('Page.navigate',{url:`file:///${path.join(folder,'landing-fa.html').replaceAll('\\','/')}`});
 await delay(500);
 await evaluate("document.documentElement.style.scrollBehavior='auto'");
 const offset=width===390?82:16;
 const start=await evaluate(`scrollY+document.querySelector('.pin-spacer').getBoundingClientRect().top-${offset}`);
 const stages=[];
 for(const p of [0,.35,.6,1,.4,-.08]) {
  await evaluate(`scrollTo(0,${start+3000*p})`); await delay(1250);
  stages.push(await evaluate("document.querySelector('.story-viewport').dataset.step"));
 }
 assert.deepEqual(stages,['0','1','2','3','3','0']);
 console.log(JSON.stringify({width,landingStages:stages}));
}
console.log(JSON.stringify({checks,issues}));assert.equal(issues.length,0,'Page layout or footer overlap regressions');console.log('PASS: all 28 page/language combinations at 3 widths; rail never overlaps footer.');
}finally{ws?.close();browser.kill()}
