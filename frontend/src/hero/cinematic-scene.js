import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { gsap } from 'gsap';

function disposeGraph(root, extraMaterials = []) {
 const geometries = new Set(), materials = new Set(extraMaterials), textures = new Set();
 root.traverse(object => {
  if (object.geometry) geometries.add(object.geometry);
  if (object.material) for (const material of [object.material].flat()) materials.add(material);
 });
 for (const material of materials) for (const value of Object.values(material)) if (value?.isTexture) textures.add(value);
 geometries.forEach(geometry => geometry.dispose());
 textures.forEach(texture => { texture.dispose(); texture.source.data?.close?.(); });
 materials.forEach(material => material.dispose());
}

// This study only loads a licensed product mesh. Geometry below is studio staging.
export function createCinematicScene(container, { url, onReady, onComplete, onError }) {
 const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'low-power' });
 const mobile = matchMedia('(max-width:700px)').matches;
 renderer.setPixelRatio(Math.min(devicePixelRatio, mobile ? 1.25 : 1.75));
 renderer.shadowMap.enabled = true;
 renderer.shadowMap.type = THREE.PCFSoftShadowMap;
 renderer.outputColorSpace = THREE.SRGBColorSpace;
 renderer.toneMapping = THREE.ACESFilmicToneMapping;
 renderer.toneMappingExposure = 1.05;
 const scene = new THREE.Scene(); scene.background = new THREE.Color('#e9e3ee');
 const camera = new THREE.PerspectiveCamera(34, 1, .05, 50);
 const rig = new THREE.Group(), parallax = new THREE.Group();
 parallax.add(rig); scene.add(parallax);
 const environmentRoom = new RoomEnvironment();
 const pmrem = new THREE.PMREMGenerator(renderer);
 let environment;
 try { environment = pmrem.fromScene(environmentRoom, .05, .1, 100); }
 catch (error) { renderer.dispose(); throw error; }
 finally { environmentRoom.dispose(); pmrem.dispose(); }
 scene.environment = environment.texture;
 scene.environmentIntensity = .65;
 scene.environmentRotation.y = .4;
 const key = new THREE.DirectionalLight('#fff5ef', 3.1); key.position.set(-3, 6, 5); key.castShadow = true;
 key.shadow.mapSize.set(mobile ? 1024 : 2048, mobile ? 1024 : 2048);
 Object.assign(key.shadow.camera, { left: -3.5, right: 3.5, top: 3.5, bottom: -3.5, near: .1, far: 20 });
 key.shadow.normalBias = .012; key.shadow.bias = -.0001;
 scene.add(key);
 const rim = new THREE.DirectionalLight('#d6ceff', 1.6); rim.position.set(4, 2, -3); scene.add(rim);
 const floor = new THREE.Mesh(new THREE.PlaneGeometry(100, 100), new THREE.MeshStandardMaterial({ color: '#d4c8dc', roughness: .86, metalness: 0 }));
 floor.rotation.x = -Math.PI / 2; floor.position.y = -1.02; floor.receiveShadow = true; scene.add(floor);
 container.appendChild(renderer.domElement);

 let disposed = false, ready = false, started = false, paused = false, visible = true;
 let gltf, materials = [], timeline, idle, clock = 0, last = 0, variant = 'Beach';
 const request = new AbortController(), view = { distance: 1 }, pointer = { x: 0, y: 0 };

 function frame(time) {
  if (disposed || !ready) return;
  const delta = Math.max(0, Math.min(time - last, .05)); last = time; clock += delta;
  parallax.rotation.y = THREE.MathUtils.damp(parallax.rotation.y, pointer.x * .12, 4, delta);
  parallax.rotation.x = THREE.MathUtils.damp(parallax.rotation.x, pointer.y * .045, 4, delta);
  rig.position.y = Math.sin(clock * .7) * .035;
  const framing = camera.aspect < 1.05 ? 1.05 / camera.aspect : 1;
  camera.position.set(2.8 * framing * view.distance, 1.4 * framing * view.distance, 4.4 * framing * view.distance);
  camera.lookAt(0, -.02, 0);
  renderer.render(scene, camera);
 }
 function sync() {
  if (disposed || !ready) return;
  const active = visible && !document.hidden && !paused;
  gsap.ticker.remove(frame);
  if (active && timeline.progress() < 1) gsap.ticker.add(frame);
  if (started) timeline.paused(!active);
 }
 function play() {
  if (!ready || disposed) return;
  clearTimeout(idle); paused = false; started = true;
  if (timeline.progress() === 1) {
   timeline.pause(0); rig.rotation.set(0, -.25, 0); view.distance = 1;
  }
  timeline.play(); sync();
 }
 function resize() {
  if (disposed) return;
  const { width, height } = container.getBoundingClientRect();
  if (!width || !height) return;
  renderer.setSize(width, height, false); camera.aspect = width / height; camera.updateProjectionMatrix();
  frame(last); // Redraw paused and completed frames after resizing clears the buffer.
 }
 function move(event) {
  if (event.pointerType === 'touch' || paused) return;
  const bounds = container.getBoundingClientRect();
  pointer.x = (event.clientX - bounds.left) / bounds.width * 2 - 1;
  pointer.y = (event.clientY - bounds.top) / bounds.height * 2 - 1;
  if (!started) play();
 }
 function leave() { pointer.x = pointer.y = 0; }
 function fail(error) {
  if (disposed) return;
  console.warn('CHARSU cinematic model uses its photographed fallback.', error);
  dispose(); onError();
 }
 function contextLost(event) { event.preventDefault(); fail(new Error('WebGL context lost')); }
 const resizeObserver = new ResizeObserver(resize); resizeObserver.observe(container);
 const intersection = new IntersectionObserver(entries => { visible = entries[0].isIntersecting; sync(); }); intersection.observe(container);
 container.addEventListener('pointermove', move); container.addEventListener('pointerleave', leave);
 document.addEventListener('visibilitychange', sync);
 renderer.domElement.addEventListener('webglcontextlost', contextLost);

 async function setVariant(name) {
  if (!ready || disposed) return;
  const definitions = gltf.parser.json.extensions?.KHR_materials_variants?.variants || [];
  const index = definitions.findIndex(item => item.name === name);
  if (index < 0) return;
  gltf.scene.traverse(object => {
   if (!object.isMesh) return;
   const association = gltf.parser.associations.get(object);
   if (association?.meshes === undefined || association?.primitives === undefined) return;
   const primitive = gltf.parser.json.meshes[association.meshes].primitives[association.primitives];
   const mapping = primitive.extensions?.KHR_materials_variants?.mappings?.find(item => item.variants.includes(index));
   if (mapping) object.material = materials[mapping.material];
  });
  variant = name; container.dataset.finish = variant; frame(last);
 }
 async function load() {
  let loaded, loadedMaterials = [];
  try {
   const response = await fetch(url, { signal: request.signal });
   if (!response.ok) throw new Error(`Model HTTP ${response.status}`);
   const bytes = await response.arrayBuffer();
   if (disposed) return;
   loaded = await new GLTFLoader().parseAsync(bytes, new URL('.', new URL(url, location.href)).href);
   loadedMaterials = await Promise.all((loaded.parser.json.materials || []).map((_, index) => loaded.parser.getDependency('material', index)));
   if (disposed) { disposeGraph(loaded.scene, loadedMaterials); return; }
   gltf = loaded; materials = loadedMaterials;
   const box = new THREE.Box3().setFromObject(gltf.scene);
   const size = box.getSize(new THREE.Vector3()), center = box.getCenter(new THREE.Vector3());
   const scale = 3.2 / Math.max(size.x, size.y, size.z);
   gltf.scene.position.copy(center).multiplyScalar(-scale); gltf.scene.scale.setScalar(scale);
   gltf.scene.traverse(object => { if (object.isMesh) { object.castShadow = true; object.receiveShadow = true; } });
   rig.add(gltf.scene); rig.rotation.y = -.25;
   timeline = gsap.timeline({ paused: true, onComplete() { frame(last); gsap.ticker.remove(frame); onComplete(); } });
   timeline.to(rig.rotation, { y: -.65, x: .06, duration: 4, ease: 'sine.inOut' }, 0)
    .to(view, { distance: .91, duration: 5, ease: 'sine.inOut' }, 0)
    .to(rig.rotation, { y: .55, z: -.04, duration: 5, ease: 'sine.inOut' }, 4)
    .to(view, { distance: 1, duration: 5, ease: 'sine.inOut' }, 7)
    .to(rig.rotation, { x: 0, y: -.25, z: 0, duration: 3, ease: 'sine.inOut' }, 9);
   ready = true; await setVariant(variant); resize(); onReady(); sync();
   idle = setTimeout(play, 1200);
  } catch (error) {
   if (!gltf && loaded) disposeGraph(loaded.scene, loadedMaterials);
   if (!disposed) fail(error);
  }
 }
 function dispose() {
  if (disposed) return;
  disposed = true; request.abort(); clearTimeout(idle); timeline?.kill(); gsap.ticker.remove(frame);
  resizeObserver.disconnect(); intersection.disconnect();
  container.removeEventListener('pointermove', move); container.removeEventListener('pointerleave', leave);
  document.removeEventListener('visibilitychange', sync); renderer.domElement.removeEventListener('webglcontextlost', contextLost);
  disposeGraph(scene, materials); environment.dispose(); key.shadow.dispose(); renderer.dispose(); renderer.domElement.remove();
  delete container.dataset.finish;
 }
 resize(); load();
 return { play, pause(value) { paused = value; if (value) clearTimeout(idle); sync(); }, setVariant, dispose };
}
