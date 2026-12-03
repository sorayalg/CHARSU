import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

export const colors = { coral: '#ff625a', orange: '#ff9b32', pink: '#ed68b4', green: '#61c9a4', yellow: '#ffe071', blue: '#7977ed', ink: '#252743', cream: '#fff8ef' };
const materials = new Map();
function material(color, metalness = 0) {
 const key = `${color}:${metalness}`;
 if (!materials.has(key)) materials.set(key, new THREE.MeshStandardMaterial({ color, roughness: metalness ? .27 : .34, metalness }));
 return materials.get(key);
}
function mesh(group, geometry, color, position = [0, 0, 0], metalness = 0) {
 const object = new THREE.Mesh(geometry, material(color, metalness));
 object.position.set(...position); object.castShadow = true; object.receiveShadow = true; group.add(object); return object;
}
function box(group, size, color, position, radius = .08) { return mesh(group, new RoundedBoxGeometry(...size, 2, radius), color, position); }
function tube(group, points, radius, color) { return mesh(group, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map(p => new THREE.Vector3(...p))), 24, radius, 8, false), color); }
function ring(group, radius, thickness, color, position) { return mesh(group, new THREE.TorusGeometry(radius, thickness, 8, 40), color, position); }
function label(group, text, position, width, color = colors.cream) {
 const canvas = document.createElement('canvas'); canvas.width = 512; canvas.height = 128;
 const ctx = canvas.getContext('2d'); ctx.fillStyle = color; ctx.font = '700 76px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 256, 64);
 const texture = new THREE.CanvasTexture(canvas); texture.colorSpace = THREE.SRGBColorSpace;
 const object = new THREE.Mesh(new THREE.PlaneGeometry(width, width / 4), new THREE.MeshBasicMaterial({ map: texture, transparent: true, depthWrite: false }));
 object.position.set(...position); group.add(object);
}
export function makeProducts() {
 const sneaker = new THREE.Group();
 box(sneaker, [1.55,.22,.64], colors.cream, [0,-.26,0]);
 box(sneaker, [1.4,.4,.59], colors.pink, [0,-.02,0]);
 box(sneaker, [.6,.48,.53], colors.coral, [-.36,.18,0]);
 for (let i=0;i<4;i++) { const lace=box(sneaker,[.09,.035,.5],colors.cream,[-.12+i*.17,.22-i*.025,0],.015); lace.rotation.z=-.12; }
 box(sneaker,[.6,.12,.025],colors.yellow,[.21,.01,.305],.03);
 const perfume = new THREE.Group();
 box(perfume,[.72,.95,.48],colors.green,[0,0,0],.13);
 box(perfume,[.4,.16,.32],colors.yellow,[0,.55,0]);
 box(perfume,[.48,.28,.38],colors.ink,[0,.75,0]);
 box(perfume,[.5,.4,.018],colors.cream,[0,.02,.25],.02); label(perfume,'N° 01',[0,.02,.265],.42,colors.ink);
 const headphones = new THREE.Group();
 tube(headphones,[[-.58,-.2,0],[-.6,.45,0],[0,.85,0],[.6,.45,0],[.58,-.2,0]],.12,colors.blue);
 for (const x of [-.59,.59]) { box(headphones,[.29,.67,.42],colors.blue,[x,-.18,0],.13); box(headphones,[.12,.53,.35],colors.ink,[x*.75,-.18,0]); }
 const watch = new THREE.Group();
 box(watch,[.47,1.72,.13],colors.orange,[0,0,0]);
 const face=mesh(watch,new THREE.CylinderGeometry(.43,.43,.19,40),colors.yellow,[0,0,.05],.6); face.rotation.x=Math.PI/2;
 const dial=mesh(watch,new THREE.CylinderGeometry(.35,.35,.02,40),colors.ink,[0,0,.16]); dial.rotation.x=Math.PI/2;
 box(watch,[.035,.24,.025],colors.cream,[0,.08,.18],.01); box(watch,[.22,.035,.025],colors.cream,[.09,0,.18],.01);
 const gift = new THREE.Group();
 box(gift,[.85,.8,.7],colors.yellow,[0,0,0]); box(gift,[.92,.16,.77],colors.orange,[0,.4,0]);
 box(gift,[.12,.85,.72],colors.coral,[0,.01,0],.02);
 for(const x of [-.17,.17]) {const bow=ring(gift,.18,.045,colors.coral,[x,.59,0]); bow.rotation.y=x*2;}
 return [sneaker,perfume,headphones,watch,gift];
}
export function makeBag() {
 const bag = new THREE.Group();
 // Separate walls keep a real opening so products disappear behind the front rim.
 box(bag,[1.6,1.7,.09],colors.coral,[0,0,.51]);
 box(bag,[1.6,1.7,.09],colors.coral,[0,0,-.51]);
 for(const x of [-.76,.76]) box(bag,[.09,1.7,1.02],colors.coral,[x,0,0]);
 box(bag,[1.55,.1,1.05],colors.coral,[0,-.81,0]);
 const handles = new THREE.Group(); bag.add(handles);
 for(const z of [-.39,.58]) tube(handles,[[-.44,.73,z],[-.4,1.36,z],[0,1.55,z],[.4,1.36,z],[.44,.73,z]],.045,colors.ink);
 label(bag,'CHARSU',[0,.02,.565],1.22);
 return {bag,handles};
}
export function makeVan() {
 const van = new THREE.Group(), body = new THREE.Group(), wheels = [];
 van.add(body);
 box(body,[2.25,1.5,1.3],colors.orange,[-.45,.4,0],.16);
 box(body,[1.03,1.12,1.28],colors.coral,[1.06,.18,0],.2);
 box(body,[.72,.51,.025],colors.ink,[1.04,.62,.652],.09);
 box(body,[.08,.48,1.0],colors.ink,[1.57,.6,0],.025);
 box(body,[3.45,.2,1.39],colors.ink,[0,-.34,0]);
 for(const z of [-.69,.69]) for(const x of [-1.04,1.08]) {
  const wheel = new THREE.Group(); wheel.position.set(x,-.43,z); van.add(wheel);
  const tire=mesh(wheel,new THREE.CylinderGeometry(.36,.36,.2,28),colors.ink); tire.rotation.x=Math.PI/2;
  const hub=mesh(wheel,new THREE.CylinderGeometry(.21,.21,.22,24),colors.cream); hub.rotation.x=Math.PI/2;
  box(wheel,[.055,.34,.24],colors.orange,[0,0,0],.015); wheels.push(wheel);
 }
 const door = new THREE.Group(); door.position.set(-1.6,.4,-.65); body.add(door);
 box(door,[.08,1.35,1.25],colors.coral,[0,0,.625]);
 label(body,'CHARSU',[-.43,.52,.661],1.65);
 box(body,[.06,.2,.28],colors.yellow,[1.6,-.08,.4],.025);
 return {van,body,wheels,door};
}
// Materials are shared only within a scene lifetime.
export function clearMaterialCache() { materials.clear(); }
