import * as THREE from 'three';
import { getCamera, getScene } from '../core/scene.js';
import { SPEED } from '../core/config.js';
import { isLocked } from '../core/controls.js';

const keys = {};
document.addEventListener('keydown', e=>{ keys[e.code]=true; });
document.addEventListener('keyup', e=>{ keys[e.code]=false; });

const fwd = new THREE.Vector3();
const rgt = new THREE.Vector3();

// Simple AABB bounds from original
function canMove(x,z){
  if(Math.abs(x)<8.6 && z<8.6 && z>-8.6) return true;
  if(Math.abs(x)<2.6 && z<=-8.5 && z>=-19.5) return true;
  if(Math.abs(x)<8.6 && z<=-18.5 && z>-36.8) return true;
  if(Math.abs(x)<2.6 && z<=-36.5 && z>=-47.5) return true;
  if(Math.abs(x)<8.6 && z<=-46.5 && z>-64.6) return true;
  return false;
}

export function updateMovement(dt){
  if(!isLocked()) return;
  const camera = getCamera();
  camera.getWorldDirection(fwd); fwd.y=0; fwd.normalize();
  rgt.crossVectors(fwd, camera.up).normalize();
  const mv = new THREE.Vector3();
  if(keys.KeyW || keys.ArrowUp) mv.add(fwd);
  if(keys.KeyS || keys.ArrowDown) mv.sub(fwd);
  if(keys.KeyD || keys.ArrowRight) mv.add(rgt);
  if(keys.KeyA || keys.ArrowLeft) mv.sub(rgt);
  if(mv.length()>0) mv.normalize().multiplyScalar(SPEED*dt);
  const nx = camera.position.x + mv.x;
  const nz = camera.position.z + mv.z;
  if(canMove(nx, camera.position.z)) camera.position.x = nx;
  if(canMove(camera.position.x, nz)) camera.position.z = nz;
  camera.position.y = 1.7;
}
