import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

// Helper to merge a list of meshes into a single mesh (static optimization)
export function mergeMeshList(meshes, material){
  if(meshes.length===0) return null;
  const geometries = meshes.map(m=>{
    m.updateMatrix();
    const g = m.geometry.clone();
    g.applyMatrix4(m.matrix);
    return g;
  });
  const merged = mergeGeometries(geometries);
  const mesh = new THREE.Mesh(merged, material);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

// Instanced scatter for repeated props
export function createScatter(geometry, material, count, areaSize, yBase){
  const mesh = new THREE.InstancedMesh(geometry, material, count);
  const dummy = new THREE.Object3D();
  for(let i=0;i<count;i++){
    dummy.position.set((Math.random()-.5)*areaSize, yBase, (Math.random()-.5)*areaSize);
    dummy.rotation.y = Math.random()*Math.PI*2;
    dummy.scale.setScalar(0.8+Math.random()*0.4);
    dummy.updateMatrix();
    mesh.setMatrixAt(i, dummy.matrix);
  }
  mesh.instanceMatrix.needsUpdate = true;
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}
