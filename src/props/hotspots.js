import * as THREE from 'three';
import { cyl, sph, grp } from '../utils/geometry.js';
import { M } from '../core/assets.js';

export const hotspots = [];

export function makeHotspot(scene, x, y, z, data, objectBuilder){
  const g = grp(scene); g.position.set(x,y,z);
  const ped = cyl(.55,.6,.65,14,M.dkstone); ped.position.y=.325; g.add(ped);
  const pedTop = cyl(.5,.5,.1,14,M.stone); pedTop.position.y=.7; g.add(pedTop);
  let repr = null;
  if(objectBuilder){
    repr = objectBuilder();
    repr.position.y = .78;
    g.add(repr);
  }
  const mat = new THREE.MeshStandardMaterial({
    color: data.acc,
    emissive: data.acc,
    emissiveIntensity: 1.2,
    toneMapped: false,
    transparent: true,
    opacity: .85
  });
  const m = sph(.18, mat); m.position.y = 1.55; g.add(m);
  const haloMat = new THREE.MeshBasicMaterial({ color: data.acc, transparent: true, opacity: .4 });
  const halo = new THREE.Mesh(new THREE.TorusGeometry(.28,.035,10,24), haloMat);
  halo.position.y = 1.55; g.add(halo);
  g.userData = { ...data, isHotspot: true, mat, hsMesh: m, haloMesh: halo, repr };
  g.traverse(child=>{ if(child.isMesh) child.userData = g.userData; });
  hotspots.push(g);
  return g;
}

export function makeFloatingHotspot(scene, x, y, z, data, existingObject, sphereY){
  const g = grp(scene); g.position.set(x,y,z);
  if(existingObject){
    g.add(existingObject);
    existingObject.position.set(0,0,0);
  }
  const sy = sphereY !== undefined ? sphereY : .6;
  const mat = new THREE.MeshStandardMaterial({
    color: data.acc,
    emissive: data.acc,
    emissiveIntensity: 1.2,
    toneMapped: false,
    transparent: true,
    opacity: .85
  });
  const m = sph(.13, mat); m.position.y = sy; g.add(m);
  const haloMat = new THREE.MeshBasicMaterial({ color: data.acc, transparent: true, opacity: .4 });
  const halo = new THREE.Mesh(new THREE.TorusGeometry(.2,.028,8,20), haloMat);
  halo.position.y = sy; g.add(halo);
  g.userData = { ...data, isHotspot: true, mat, hsMesh: m, haloMesh: halo, repr: existingObject };
  g.traverse(child=>{ if(child.isMesh) child.userData = g.userData; });
  hotspots.push(g);
  return g;
}
