import * as THREE from 'three';

// Target group redirect for room building
let targetGroup = null;

export function setTargetGroup(g){ targetGroup = g; }
export function getTargetGroup(){ return targetGroup; }

export function add(scene, obj){
  (targetGroup || scene).add(obj);
  return obj;
}

export function mk(geo, mat){
  const m = new THREE.Mesh(geo, mat);
  m.receiveShadow = true;
  m.castShadow = true;
  return m;
}

export function box(w,h,d,mat){ return mk(new THREE.BoxGeometry(w,h,d), mat); }
export function cyl(rt,rb,h,s,mat){ return mk(new THREE.CylinderGeometry(rt,rb,h,s||12), mat); }
export function cone(r,h,s,mat){ return mk(new THREE.ConeGeometry(r,h,s||12), mat); }
export function sph(r,mat){ return mk(new THREE.SphereGeometry(r,16,16), mat); }

export function placed(scene, mesh, x, y, z, ry){
  mesh.position.set(x,y,z);
  if(ry !== undefined) mesh.rotation.y = ry;
  add(scene, mesh);
  return mesh;
}

export function grp(scene){
  const g = new THREE.Group();
  add(scene, g);
  return g;
}
