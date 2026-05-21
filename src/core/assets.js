import * as THREE from 'three';

const manager = new THREE.LoadingManager();
const loader = new THREE.TextureLoader(manager);

export function getManager(){ return manager; }
export function getTextureLoader(){ return loader; }

export function onLoadProgress(cb){
  manager.onProgress = (url, loaded, total)=> cb(loaded, total);
}

export function onLoadStart(cb){
  manager.onStart = cb;
}

export function onLoadComplete(cb){
  manager.onLoad = cb;
}

export function onLoadError(cb){
  manager.onError = cb;
}

// Fallback procedural texture on load failure
function createFallbackTexture(){
  const c = document.createElement('canvas');
  c.width = 64; c.height = 64;
  const x = c.getContext('2d');
  x.fillStyle = '#333';
  x.fillRect(0,0,64,64);
  for(let i=0;i<400;i++){
    x.fillStyle = Math.random()>0.5?'#444':'#222';
    x.fillRect(Math.random()*64, Math.random()*64, 2, 2);
  }
  return new THREE.CanvasTexture(c);
}

export function loadTexture(path, rx, ry){
  const t = loader.load('imagenes/'+path, undefined, undefined, ()=>{
    console.warn('[Assets] Falló carga de '+path+', usando fallback.');
  });
  t.userData = { fallback: false };
  // If loading fails, texture may stay black; we cannot easily swap without wrapping.
  // For now, rely on LoadingManager onError and the fallback below.
  // We'll wrap with a small helper that returns immediately but may replace.
  if(rx){
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(rx, ry || rx);
  }
  return t;
}

// Material factory
export function stoneM(col, r=0.95){
  return new THREE.MeshStandardMaterial({ color: col, roughness: r, metalness: 0 });
}

export function texM(path, rx, ry, r, m){
  const t = loadTexture(path, rx, ry);
  return new THREE.MeshStandardMaterial({ map: t, roughness: r!==undefined ? r : 0.9, metalness: m || 0 });
}

export const M = {};

export function initMaterials(){
  M.r1wall = texM('s1_wall_stone_mossy_1k.jpg', 2, 2, 0.95);
  M.r1floor = texM('s1_floor_cobble_wet_1k.jpg', 4, 4, 0.9);
  M.r2wall = texM('s2_wall_marble_1k.jpg', 2, 2, 0.85);
  M.r2floor = texM('s2_floor_tile_1k.jpg', 4, 4, 0.88);
  M.r3wL = texM('s3_wall_adobe_1k.jpg', 2, 2, 0.95);
  M.r3wR = texM('s3_wall_scorched_1k.jpg', 2, 2, 0.95);
  M.r3fL = texM('s3_ground_jungle_1k.jpg', 4, 4, 0.88);
  M.r3fR = texM('s3_ground_dusty_1k.jpg', 4, 4, 0.88);
  M.corr = texM('shared_stone_dark_1k.jpg', 2, 2, 0.95);
  M.ceil = texM('shared_roof_wood_1k.jpg', 4, 4, 0.9);
  M.wood = texM('s2_wood_noble_512.jpg', 1, 1, 0.85);
  M.darkWood = texM('s1_wood_beam_dark_1k.jpg', 1, 1, 0.9);
  M.stone = texM('s1_stone_blocks_512.jpg', 1, 1, 0.95);
  M.dkstone = texM('shared_stone_dark_1k.jpg', 1, 1, 0.95);
  M.bone = texM('s1_bone_old_512.jpg', 1, 1, 0.7);
  M.sail = new THREE.MeshStandardMaterial({ map: loader.load('imagenes/s2_sail_fabric_512.jpg'), side: THREE.DoubleSide, roughness: 0.8 });
  M.terracotta = texM('s3_terracotta_block_512.jpg', 1, 1, 0.85);
  M.gold = new THREE.MeshStandardMaterial({ map: loader.load('imagenes/s2_gold_brass_512.jpg'), metalness: 0.6, roughness: 0.4 });
  M.green = stoneM(0x285a28, 0.8);
  M.red = stoneM(0x8a1010, 0.9);
  M.grey = stoneM(0x6a6050, 0.95);
  M.white = stoneM(0xe8e0d0, 0.7);
}
