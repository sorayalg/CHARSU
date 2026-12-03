// Requires local Edge (or CHARSU_BROWSER), Python venv, and a completed Vite build.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';

const delay = ms => new Promise(resolve => setTimeout(resolve, ms));
const cache = path.resolve('.npm-cache/hero-browser'); fs.mkdirSync(cache, { recursive: true });
const python = process.platform === 'win32' ? 'venv/Scripts/python.exe' : 'venv/bin/python';
const server = spawn(python, ['-c', `import os
os.environ['DJANGO_SETTINGS_MODULE']='config.test_settings'
from django.conf import settings
settings.DATABASES['default']['NAME']='file:hero-preview?mode=memory&cache=shared'
settings.DATABASES['default']['OPTIONS']={'uri':True}
import django
django.setup()
from django.core.management import call_command
call_command('migrate',verbosity=0)
from products.models import Category, Product
category=Category.objects.create(name='Preview',slug='hero-preview')
Product.objects.create(name='Preview headphones',slug='hero-headphones',category=category,price='49.00',stock=5)
call_command('runserver','127.0.0.1:8766',use_reloader=False,insecure=True,verbosity=0)
`], { stdio: ['ignore','ignore','pipe'], windowsHide: true });
let serverErrors = ''; server.stderr.on('data', chunk => { serverErrors += chunk; });
let browser, ws;
try {
 for(let i=0;i<80;i++){try{if((await fetch('http://127.0.0.1:8766/',{signal:AbortSignal.timeout(1000)})).ok)break;}catch{} if(i===79||server.exitCode!==null)throw Error('Django preview failed to start: '+serverErrors);await delay(250);}
 browser = spawn(process.env.CHARSU_BROWSER || 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', ['--headless','--no-sandbox','--no-first-run','--enable-unsafe-swiftshader','--remote-debugging-port=9242',`--user-data-dir=${cache}/profile`,'about:blank'], { stdio:'ignore', windowsHide:true });
 let targets;
 for(let i=0;i<60;i++){try{targets=await(await fetch('http://127.0.0.1:9242/json')).json();if(targets.some(t=>t.type==='page'))break;}catch{}await delay(250);}
 ws=new WebSocket(targets.find(t=>t.type==='page').webSocketDebuggerUrl);
 await new Promise((resolve,reject)=>{ws.onopen=resolve;ws.onerror=reject;});
 let id=0;const pending=new Map(),errors=[],requests=[],failedAssets=[];
 ws.onmessage=event=>{const message=JSON.parse(event.data);if(pending.has(message.id)){pending.get(message.id)(message);pending.delete(message.id);}if(message.method==='Runtime.exceptionThrown')errors.push(message.params.exceptionDetails);if(message.method==='Network.requestWillBeSent')requests.push(message.params.request.url);if(message.method==='Network.responseReceived'&&message.params.response.url.includes('/static/')&&message.params.response.status>=400)failedAssets.push(message.params.response.url);};
 const call=(method,params={})=>new Promise(resolve=>{const next=++id;pending.set(next,resolve);ws.send(JSON.stringify({id:next,method,params}));});
 const evaluate=async expression=>{const response=await call('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(response.result.exceptionDetails)throw Error(JSON.stringify(response.result.exceptionDetails));return response.result.result.value;};
 const waitFor=async expression=>{for(let i=0;i<220;i++){if(await evaluate(expression))return;await delay(100);}throw Error(`Timed out: ${expression}`);};
 await call('Page.enable');await call('Runtime.enable');await call('Network.enable');
 if(process.argv.includes('--cinematic')) {
  await call('Emulation.setDeviceMetricsOverride',{width:1400,height:950,deviceScaleFactor:1,mobile:false});
  await call('Page.navigate',{url:'http://127.0.0.1:8766/?hero=cinematic'});
  await waitFor("document.querySelector('.ch-cinema-visual')?.dataset.status==='ready'");
  await evaluate("document.querySelector('[data-cinematic-pause]').click()");
  assert.equal(await evaluate("document.querySelector('[data-cinematic-pause]').getAttribute('aria-pressed')"),'true');
  assert.equal(await evaluate("document.querySelector('.ch-cinema-scene').dataset.finish"),'Beach');
  for(const width of [1400,850,390]) {
   await call('Emulation.setDeviceMetricsOverride',{width,height:950,deviceScaleFactor:1,mobile:width===390});await delay(350);
   assert.equal(await evaluate('document.documentElement.scrollWidth<=innerWidth+1'),true,`Cinematic overflow at ${width}`);
   const shot=await call('Page.captureScreenshot',{format:'png',captureBeyondViewport:true});fs.writeFileSync(`${cache}/cinematic-${width}.png`,Buffer.from(shot.result.data,'base64'));
  }
  await call('Emulation.setDeviceMetricsOverride',{width:1400,height:950,deviceScaleFactor:1,mobile:false});await delay(350);
  await evaluate("document.querySelector('.ch-cinema-edition').style.visibility='hidden'");
  const clip=await evaluate("(()=>{const r=document.querySelector('.ch-cinema-scene').getBoundingClientRect();return{x:r.x+scrollX,y:r.y+scrollY,width:r.width,height:r.height,scale:1}})()");
  const poster=await call('Page.captureScreenshot',{format:'png',clip,captureBeyondViewport:true});fs.writeFileSync(`${cache}/cinematic-poster.png`,Buffer.from(poster.result.data,'base64'));
  await evaluate("document.querySelector('.ch-cinema-edition').style.visibility='visible';document.querySelectorAll('.ch-cinema-finishes button')[1].click()");
  await waitFor("document.querySelector('.ch-cinema-scene').dataset.finish==='Midnight'");
  await evaluate("document.querySelectorAll('.ch-cinema-finishes button')[2].click()");
  await waitFor("document.querySelector('.ch-cinema-scene').dataset.finish==='Street'");
  await evaluate("document.querySelector('[data-cinematic-play]').click()");
  await waitFor("document.querySelector('.ch-cinema-visual')?.dataset.status==='complete'");
  await evaluate("document.querySelector('[data-cinematic-play]').click()");await delay(250);
  assert.equal(await evaluate("document.querySelector('.ch-cinema-visual').dataset.status"),'ready');
  await evaluate("document.querySelector('.ch-cinema-scene canvas').getContext('webgl2').getExtension('WEBGL_lose_context').loseContext()");
  await waitFor("document.querySelector('.ch-cinema-visual')?.dataset.status==='fallback'&&!document.querySelector('.ch-cinema-scene canvas')");
  await call('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
  await waitFor("document.querySelector('.ch-cinema-visual')?.dataset.status==='still'");
  requests.length=0;await call('Page.navigate',{url:'http://127.0.0.1:8766/?hero=cinematic'});
  await waitFor("document.querySelector('.ch-cinema-visual')?.dataset.status==='still'");await delay(300);
  assert.equal(requests.some(url=>url.endsWith('.glb')),false,'Reduced-motion preview requested a GLB');
  await call('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'no-preference'}]});
  await waitFor("document.querySelector('.ch-cinema-visual')?.dataset.status==='ready'");
  await evaluate("document.cookie='django_language=fa;path=/'");
  await call('Emulation.setDeviceMetricsOverride',{width:390,height:950,deviceScaleFactor:1,mobile:true});
  requests.length=0;await call('Page.navigate',{url:'http://127.0.0.1:8766/?hero=cinematic'});
  await waitFor("document.querySelector('.ch-cinema-visual')?.dataset.status==='ready'");
  assert.equal(requests.some(url=>url.includes('shoe-mobile.glb')),true);
  assert.equal(requests.some(url=>url.includes('shoe-desktop.glb')),false);
  assert.equal(await evaluate("document.documentElement.dir==='rtl'&&document.documentElement.scrollWidth<=innerWidth+1"),true);
  await evaluate("document.querySelector('[data-cinematic-pause]').click()");
  const persian=await call('Page.captureScreenshot',{format:'png',captureBeyondViewport:true});fs.writeFileSync(`${cache}/cinematic-fa.png`,Buffer.from(persian.result.data,'base64'));
  requests.length=0;await call('Page.navigate',{url:'http://127.0.0.1:8766/'});await waitFor("Boolean(document.querySelector('.ch-hero:not(.ch-cinema)'))");await delay(300);
  assert.equal(requests.some(url=>url.endsWith('.glb')),false,'Default homepage requested cinematic models');
  requests.length=0;await call('Page.navigate',{url:'http://127.0.0.1:8766/shop/?hero=cinematic'});await waitFor("Boolean(document.querySelector('.shop-dashboard'))");await delay(300);
  assert.equal(requests.some(url=>url.endsWith('.glb')),false,'Shop requested cinematic models');
  assert.equal(errors.length,0,JSON.stringify(errors));assert.deepEqual(failedAssets,[]);
  console.log('PASS: cinematic GLB loading, all material variants, controls, camera timeline, replay, context-loss fallback, reduced-motion without GLB, mobile asset selection, RTL, 3 widths, unchanged default homepage and shop.');
 } else {
 await call('Page.navigate',{url:'http://127.0.0.1:8766/'});
 await waitFor("Boolean(document.querySelector('.ch-scene canvas'))");
 assert.equal(await evaluate("document.querySelectorAll('.landing-products .landing-product').length"),1);
 await evaluate("document.querySelector('.ch-controls button:nth-child(2)').click()");
 assert.equal(await evaluate("document.querySelector('.ch-controls button:nth-child(2)').textContent"),'Resume');
 for(const width of [1400,850,390]){
  await call('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:width===390});await delay(250);
  assert.equal(await evaluate('document.documentElement.scrollWidth<=innerWidth+1'),true,`Overflow at ${width}`);
  assert.equal(await evaluate("document.querySelector('.ch-scene canvas').width>0"),true);
  if(width===390){const shot=await call('Page.captureScreenshot',{format:'png'});fs.writeFileSync(`${cache}/mobile.png`,Buffer.from(shot.result.data,'base64'));}
 }
 await call('Emulation.setDeviceMetricsOverride',{width:1400,height:950,deviceScaleFactor:1,mobile:false});
 await evaluate("document.querySelector('.ch-controls button').click()");await delay(700);
 const shot=await call('Page.captureScreenshot',{format:'png'});fs.writeFileSync(`${cache}/desktop.png`,Buffer.from(shot.result.data,'base64'));
 await waitFor("document.querySelector('.ch-controls button').textContent==='Replay'");
 assert.equal(await evaluate("document.querySelector('.ch-signature').classList.contains('is-visible')"),true);
 await evaluate("document.querySelector('.ch-controls button').click()");
 await delay(300);
 assert.equal(await evaluate("document.querySelector('.ch-controls button').textContent"),'Play story');
 await call('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
 await waitFor("!document.querySelector('.ch-scene canvas')&&Boolean(document.querySelector('.ch-poster'))");
 await call('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'no-preference'}]});
 await waitFor("Boolean(document.querySelector('.ch-scene canvas'))");
 await evaluate("document.querySelector('.ch-scene').dispatchEvent(new PointerEvent('pointermove',{pointerType:'mouse',clientX:900,clientY:300}))");
 await waitFor("document.querySelector('[role=status]').textContent==='Good things, gathered'");
 await evaluate("document.querySelector('.ch-scene canvas').getContext('webgl2').getExtension('WEBGL_lose_context').loseContext()");
 await waitFor("!document.querySelector('.ch-scene canvas')&&Boolean(document.querySelector('.ch-poster'))");
 await call('Page.navigate',{url:'http://127.0.0.1:8766/'});
 await waitFor("document.querySelector('.ch-controls button')?.textContent==='Replay'");
 const blocked=await call('Page.addScriptToEvaluateOnNewDocument',{source:"const original=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(type,...args){return type.startsWith('webgl')?null:original.call(this,type,...args)}"});
 await call('Page.navigate',{url:'http://127.0.0.1:8766/'});
 await waitFor("Boolean(document.querySelector('.ch-poster'))&&!document.querySelector('.ch-scene canvas')");
 await delay(500);
 assert.equal(await evaluate("document.querySelectorAll('.ch-controls button').length"),0);
 await call('Page.removeScriptToEvaluateOnNewDocument',{identifier:blocked.result.identifier});
 await evaluate("document.cookie='django_language=fa;path=/'");
 await call('Emulation.setDeviceMetricsOverride',{width:390,height:900,deviceScaleFactor:1,mobile:true});
 await call('Page.navigate',{url:'http://127.0.0.1:8766/'});await waitFor("Boolean(document.querySelector('.ch-scene canvas'))");
 assert.equal(await evaluate("document.documentElement.dir==='rtl'&&document.documentElement.scrollWidth<=innerWidth+1"),true);
 requests.length=0;
 await call('Page.navigate',{url:'http://127.0.0.1:8766/shop/'});await waitFor("Boolean(document.querySelector('.shop-dashboard'))");await delay(500);
 assert.equal(requests.some(url=>/\/scene-[^/]+\.js/.test(url)),false,'Shop loaded Three.js');
 assert.equal(errors.length,0,JSON.stringify(errors));
 assert.deepEqual(failedAssets,[],'Static asset requests failed');
 console.log('PASS: WebGL scene, controls, full sequence, replay, pointer activation, idle completion, 3 widths, Persian RTL, reduced-motion changes, unavailable/lost WebGL fallback, product preservation, static assets, shop isolation.');
 }
} finally {ws?.close();browser?.kill();server.kill();}
