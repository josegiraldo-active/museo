import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { initRenderer, onResize, render, getRenderer } from './core/renderer.js';
import { initScene, getTorches, setRoomLights } from './core/scene.js';
import { initControls, getControls, getState } from './core/controls.js';
import { initMaterials, M } from './core/assets.js';
import { setRoomAudio } from './core/audio.js';
import { updateMovement } from './utils/movement.js';
import { checkRay, rebuildRayTargets, getHovered } from './utils/raycaster.js';
import { updateHUD } from './ui/hud.js';
import { initModalUI, openModal } from './ui/modal.js';
import { initOverlayUI, onControlsLock } from './ui/overlay.js';
import { buildCorridor } from './rooms/corridors.js';
import { buildRoom1 } from './rooms/room1.js';
import { buildRoom2 } from './rooms/room2.js';
import { buildRoom3 } from './rooms/room3.js';
import { ROOMS_INFO, getZone } from './core/config.js';
import { hotspots } from './props/hotspots.js';

// ── 1. INIT ──────────────────────────────────────────────────────────────────
const canvas = document.getElementById('c');
initMaterials();
const { scene, camera } = initScene();
scene.userData = { ...scene.userData, ceilMat: M.ceil, targetGroup: null };

initRenderer(canvas, scene, camera);
initControls(camera, canvas);
initOverlayUI();
initModalUI(getControls());

const pmrem = new THREE.PMREMGenerator(getRenderer());
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
pmrem.dispose();

// ── 2. BUILD MUSEUM ──────────────────────────────────────────────────────────
buildRoom1(scene);
buildCorridor(scene, -14, M.corr);
buildRoom2(scene);
buildCorridor(scene, -42, M.corr);
buildRoom3(scene);

rebuildRayTargets();

// Corridor accent lights
const cl1 = new THREE.PointLight(0x405040, 1.1, 8); cl1.position.set(0, 3, -14); scene.add(cl1);
const cl2 = new THREE.PointLight(0x403020, 1.0, 8); cl2.position.set(0, 3, -42); scene.add(cl2);

// ── 3. PARTICLES ─────────────────────────────────────────────────────────────
const ptSystems = [];
function mkParticles(zc, count, col, spread){
  const geo = new THREE.BufferGeometry();
  const pos = new Float32Array(count * 3);
  const vel = Array.from({length:count}, () => ({
    x: (Math.random() - .5) * .004,
    y:  Math.random() * .003 + .001,
    z: (Math.random() - .5) * .004
  }));
  for(let i = 0; i < count; i++){
    pos[i*3]   = (Math.random() - .5) * spread;
    pos[i*3+1] =  Math.random() * 4.5;
    pos[i*3+2] = zc + (Math.random() - .5) * spread;
  }
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const mat = new THREE.PointsMaterial({
    color: col, size: .045, transparent: true,
    opacity: .55, depthWrite: false, blending: THREE.AdditiveBlending
  });
  const pts = new THREE.Points(geo, mat);
  scene.add(pts);
  ptSystems.push({ pts, vel, geo, pos, zc, spread });
}
mkParticles(   0, 120, 0x5cbf82, 16);
mkParticles( -28, 100, 0xc9a227, 16);
mkParticles( -56, 120, 0x7a4418,  9);  // polvo ámbar — tierra agotada
mkParticles( -56, 100, 0x4a2810,  9);  // ocre oscuro — ceniza y decadencia

// ── 4. INTERACTIONS ──────────────────────────────────────────────────────────
document.addEventListener('click', () => {
  if(getState() === 'PLAYING'){
    const h = getHovered();
    if(h){ getControls().unlock(); openModal(h.userData); }
  }
});

getControls().addEventListener('lock', () => { onControlsLock(); });
window.addEventListener('resize', () => { onResize(camera); });

// ── 5. ANIMATION LOOP ────────────────────────────────────────────────────────
let prev = performance.now(), lastRay = 0;

function animate(){
  requestAnimationFrame(animate);
  const now = performance.now();
  const dt  = Math.min((now - prev) / 1000, .05);
  prev = now;
  const t = now * .001;

  updateMovement(dt);
  if(getState() === 'PLAYING' && now - lastRay > 100){ lastRay = now; checkRay(); }

  const zoneChanged = updateHUD(camera.position.z);
  if(zoneChanged){
    const zone = getZone(camera.position.z);
    const info = ROOMS_INFO[zone];
    if(info){
      setRoomLights(info.fog, info.audIdx);
      setRoomAudio(info.audIdx);
    }
  }

  // Torch flicker
  getTorches().forEach((tc, i) => {
    const fi = tc.base * (1 + .13 * Math.sin(t*4.7 + i*1.5) + .08 * Math.sin(t*13 + i*2.3));
    tc.l.intensity = fi;
    tc.flame.position.copy(tc.l.position);
  });

  // Hotspot hover scale (paintings use repr = canvas mesh for subtle zoom)
  hotspots.forEach((h, i) => {
    if(h.userData.hsMesh){
      const p  = .85 + .15 * Math.sin(t*2.8 + i*.7);
      const op = .70 + .30 * Math.sin(t*2   + i*.9);
      h.userData.hsMesh.scale.setScalar(p);
      if(h.userData.mat) h.userData.mat.opacity = op;
    }
    if(h.userData.haloMesh){
      const p = .85 + .15 * Math.sin(t*2.8 + i*.7);
      h.userData.haloMesh.scale.setScalar(p);
      h.userData.haloMesh.material.opacity = .35 + .15 * Math.sin(t*2 + i*.9);
    }
    if(h.userData.repr){
      // Compare via userData reference since raycaster returns the child mesh, not the group
      const hov = getHovered();
      const isHovered = !!(hov && hov.userData === h.userData);
      const targetScale = isHovered ? 1.04 : 1.0;
      h.userData.repr.scale.lerp(
        new THREE.Vector3(targetScale, targetScale, targetScale), .08
      );
    }
  });

  // Particle drift
  ptSystems.forEach(ps => {
    const p = ps.geo.attributes.position.array;
    for(let i = 0; i < ps.vel.length; i++){
      p[i*3]   += ps.vel[i].x;
      p[i*3+1] += ps.vel[i].y;
      p[i*3+2] += ps.vel[i].z;
      if(p[i*3+1] > 4.9){
        p[i*3+1] = 0;
        p[i*3]   = (Math.random() - .5) * ps.spread;
        p[i*3+2] = ps.zc + (Math.random() - .5) * ps.spread;
      }
    }
    ps.geo.attributes.position.needsUpdate = true;
  });

  render(scene, camera);
}
animate();
