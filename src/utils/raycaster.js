import * as THREE from 'three';
import { getCamera } from '../core/scene.js';
import { hotspots } from '../props/hotspots.js';

const ray = new THREE.Raycaster();
const C2 = new THREE.Vector2(0,0);
let hovered = null;
const hslabelEl = document.getElementById('hslabel');
const hsltextEl = document.getElementById('hsltext');
const hsldistEl = document.getElementById('hsldist');
const hsdistEl = document.getElementById('hsdist');

// Cache flat array of raycast targets
let rayTargets = [];
export function rebuildRayTargets(){
  rayTargets = [];
  hotspots.forEach(g=>{
    // quick bounding distance culling could be added here
    g.traverse(c=>{ if(c.isMesh) rayTargets.push(c); });
  });
}

function getHotspotGroup(mesh){
  let p = mesh;
  while(p){
    if(p.userData && p.userData.isHotspot) return p;
    p = p.parent;
  }
  return null;
}

let lastHoverSound = 0;
function playHoverSound(){
  const now = performance.now();
  if(now - lastHoverSound < 180) return;
  lastHoverSound = now;
  const aud = (window.AudioContext || window.webkitAudioContext) ? new (window.AudioContext||window.webkitAudioContext)() : null;
  if(!aud) return;
  const o = aud.createOscillator();
  const g = aud.createGain();
  o.type = 'sine'; o.frequency.value = 880;
  g.gain.setValueAtTime(.015, aud.currentTime);
  g.gain.exponentialRampToValueAtTime(.001, aud.currentTime+.08);
  o.connect(g); g.connect(aud.destination);
  o.start(); o.stop(aud.currentTime+.08);
}

export function checkRay(){
  const camera = getCamera();
  ray.setFromCamera(C2, camera);
  const hits = ray.intersectObjects(rayTargets);
  if(hits.length>0 && hits[0].distance < 10){
    const g = getHotspotGroup(hits[0].object);
    if(g){
      if(hovered !== g){
        if(hovered && hovered.userData.hsMesh){
          hovered.userData.hsMesh.scale.setScalar(1);
        }
        hovered = g;
        playHoverSound();
      }
      hsltextEl.textContent = hovered.userData.title || '';
      hsldistEl.textContent = Math.round(hits[0].distance) + ' m';
      hslabelEl.classList.add('show');
      hsdistEl.textContent = Math.round(hits[0].distance) + ' m — CLIC PARA ESCUCHAR';
      document.body.classList.add('hovered');
      return;
    }
  }
  if(hovered){
    if(hovered.userData.hsMesh) hovered.userData.hsMesh.scale.setScalar(1);
    hovered = null;
  }
  hslabelEl.classList.remove('show');
  document.body.classList.remove('hovered');
}

export function getHovered(){ return hovered; }
