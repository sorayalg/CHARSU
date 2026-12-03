import * as THREE from 'three';
import { gsap } from 'gsap';
import { makeProducts, makeBag, makeVan, clearMaterialCache } from './models';

export function createScene(container, { onStage, onComplete }) {
 const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
 renderer.setPixelRatio(Math.min(devicePixelRatio, innerWidth < 700 ? 1.25 : 1.75));
 renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
 renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.3;
 container.appendChild(renderer.domElement);
 const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(35,1,.1,60);
 camera.position.set(0,3.7,11.8); camera.lookAt(0,.65,0);
 const world = new THREE.Group(); scene.add(world);
 scene.add(new THREE.HemisphereLight('#e7edff','#c89db1',3));
 const key = new THREE.DirectionalLight('#fff4df',4); key.position.set(-3,7,5); key.castShadow=true;
 key.shadow.mapSize.set(1024,1024); Object.assign(key.shadow.camera,{left:-7,right:7,top:7,bottom:-7}); key.shadow.bias=-.001; key.shadow.normalBias=.03; scene.add(key);
 const fill = new THREE.DirectionalLight('#b9caff',2); fill.position.set(4,3,-4); scene.add(fill);
 const floor = new THREE.Mesh(new THREE.PlaneGeometry(200,200),new THREE.ShadowMaterial({opacity:.15})); floor.rotation.x=-Math.PI/2; floor.position.y=-1.05; floor.receiveShadow=true; scene.add(floor);
 const products=makeProducts(), {bag,handles}=makeBag(), {van,body,wheels,door}=makeVan();
 world.add(bag,van,...products); bag.position.set(0,-.12,0); bag.rotation.y=-.17;
 const positions=[[-2,1.6,.3],[1.95,1.7,-.2],[-1.9,-.02,1],[1.85,-.05,.65],[.05,2.65,-.45]];
 products.forEach((p,i)=>{p.position.set(...positions[i]);p.scale.setScalar(.68);p.rotation.set(.1,(i%2?-.3:.3),(i%2?-.22:.15));});
 const initial=products.map(p=>({position:p.position.clone(),rotation:p.rotation.clone()}));
 const pointer={x:0,y:0}, motion={float:1,drive:0}; let started=false, paused=false, disposed=false, visible=true, clock=0, last=0, idle;
 van.position.set(-9,-.25,-.1); van.scale.setScalar(.78); van.rotation.y=-.2;
 const signature=container.parentElement.querySelector('.ch-signature');
 const timeline=gsap.timeline({paused:true,onComplete(){ gsap.ticker.remove(render); onComplete(); }});
 timeline.set(signature,{opacity:0,y:15},0);
 timeline.call(()=>onStage(1),[],0);
 products.forEach((p,i)=>{
  const at=.25+i*.52;
  timeline.to(p.position,{x:0,z:0,y:1.9,duration:.65,ease:'power2.inOut'},at)
   .to(p.rotation,{x:.4,y:Math.PI*(i%2?1:-1),z:0,duration:.9,ease:'power2.inOut'},at)
   .to(p.scale,{x:.32,y:.32,z:.32,duration:.7},at+.2)
   .to(p.position,{y:-.2,duration:.45,ease:'power2.in'},at+.65)
   .set(p,{visible:false},at+1.1);
 });
 timeline.to(motion,{float:0,duration:.3},0)
  .call(()=>onStage(2),[],3.55)
  .to(bag.scale,{z:.24,y:.9,duration:.55,ease:'power2.inOut'},3.55)
  .to(handles.scale,{y:.75,duration:.5},3.55)
  .to(van.position,{x:1.7,duration:1.5,ease:'power3.out'},4.15)
  .to(wheels.map(w=>w.rotation),{z:-Math.PI*4,duration:1.5,ease:'power3.out'},4.15)
  .to(door.rotation,{y:-Math.PI*.65,duration:.5},4.7)
  .to(bag.position,{x:-.1,y:.9,z:.2,duration:.65,ease:'power2.out'},5.5)
  .to(bag.scale,{x:.35,y:.35,z:.2,duration:.7},5.5)
  .to(bag.position,{x:.9,y:.1,z:-.15,duration:.65,ease:'power2.inOut'},6.15)
  .set(bag,{visible:false},6.8)
  .to(door.rotation,{y:0,duration:.45},6.8)
  .call(()=>onStage(3),[],7.25)
  .to(motion,{drive:1,duration:.6},7.25)
  .to(van.position,{x:8,duration:2.15,ease:'power2.in'},7.25)
  .to(wheels.map(w=>w.rotation),{z:-Math.PI*10,duration:2.15,ease:'power2.in'},7.25)
  .to(motion,{drive:0,duration:.1},9.4)
  .to(signature,{opacity:1,y:0,duration:.85,ease:'power2.out'},9.4);
 function start() { if(disposed||paused||started)return; started=true; clearTimeout(idle); timeline.play(); sync(); }
 function reset() {
  clearTimeout(idle); timeline.pause(0); products.forEach((p,i)=>{p.visible=true;p.position.copy(initial[i].position);p.rotation.copy(initial[i].rotation);p.scale.setScalar(.68);});
  bag.visible=true; bag.position.set(0,-.12,0);bag.scale.set(1,1,1);handles.scale.set(1,1,1); van.position.set(-9,-.25,-.1);door.rotation.y=0;motion.float=1;motion.drive=0;
  wheels.forEach(w=>w.rotation.z=0);onStage(0);paused=false;started=false;start();
 }
 function move(event) { if(event.pointerType==='touch')return; const bounds=container.getBoundingClientRect();pointer.x=(event.clientX-bounds.left)/bounds.width*2-1;pointer.y=(event.clientY-bounds.top)/bounds.height*2-1; start(); }
 function leave() { pointer.x=pointer.y=0; }
 function resize() { const {width,height}=container.getBoundingClientRect();if(!width||!height)return;renderer.setSize(width,height,false);camera.aspect=width/height;camera.position.z=camera.aspect<1?14.8:11.8;camera.updateProjectionMatrix();renderer.render(scene,camera); }
 const observer=new ResizeObserver(resize);observer.observe(container);resize();
 const intersection=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync();});intersection.observe(container);
 function sync() { if(disposed)return;const active=visible&&!document.hidden&&!paused; if(active&&timeline.progress()<1)gsap.ticker.add(render);else gsap.ticker.remove(render);if(started){if(active)timeline.resume();else timeline.pause();} }
 function render(time) {
  if(disposed||!visible||document.hidden||paused){last=time;return;}
  const delta=Math.min(time-last,.05)||0;last=time;clock+=delta;
  if(timeline.progress()===1)return;
  world.rotation.y=THREE.MathUtils.damp(world.rotation.y,pointer.x*.1,4,delta);
  world.rotation.x=THREE.MathUtils.damp(world.rotation.x,pointer.y*.04,4,delta);
  if(!started)products.forEach((p,i)=>{p.position.y=positions[i][1]+Math.sin(clock*1.4+i)*.1;p.rotation.z=initial[i].rotation.z+Math.sin(clock+i)*.04;});
  body.position.y=Math.sin(clock*17)*.025*motion.drive;body.rotation.z=Math.sin(clock*13)*.012*motion.drive;
  renderer.render(scene,camera);
 }
 // GSAP's ticker is the sole render scheduler; no second requestAnimationFrame loop.
 gsap.ticker.add(render);
 container.addEventListener('pointermove',move);container.addEventListener('pointerleave',leave);document.addEventListener('visibilitychange',sync);
 const loss=e=>{e.preventDefault();dispose();container.dispatchEvent(new CustomEvent('hero-context-lost',{bubbles:true}));};renderer.domElement.addEventListener('webglcontextlost',loss);
 idle=setTimeout(start,2600);
 function dispose() {
  if(disposed)return;disposed=true;clearTimeout(idle);timeline.kill();gsap.set(signature,{clearProps:'opacity,transform'});gsap.ticker.remove(render);observer.disconnect();intersection.disconnect();
  container.removeEventListener('pointermove',move);container.removeEventListener('pointerleave',leave);document.removeEventListener('visibilitychange',sync);renderer.domElement.removeEventListener('webglcontextlost',loss);
  const geometries=new Set(),materials=new Set(),textures=new Set();scene.traverse(o=>{if(o.geometry)geometries.add(o.geometry);if(o.material)for(const m of [o.material].flat()){materials.add(m);for(const value of Object.values(m))if(value?.isTexture)textures.add(value);}});
  geometries.forEach(g=>g.dispose());textures.forEach(t=>t.dispose());materials.forEach(m=>m.dispose());clearMaterialCache();renderer.dispose();renderer.domElement.remove();
 }
 return {play(){if(timeline.progress()===1)reset();else {paused=false;start();sync();}},pause(value){paused=value;sync();if(!paused&&!started)start();},dispose};
}
