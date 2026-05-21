import * as THREE from 'three';
import { buildRoom } from './corridors.js';
import { box, cyl, add } from '../utils/geometry.js';
import { M, getTextureLoader } from '../core/assets.js';
import { DATA } from '../data/content.js';
import { makePainting } from '../props/paintings.js';
import { torch } from '../core/scene.js';

const WX = 8.98;

// Paredes norte y sur de sala 2
const S_WALL_Z = -28 + 9.15;   // -18.85  (sur, entrada desde sala 1)
const N_WALL_Z = -28 - 9.15;   // -37.15  (norte, salida hacia sala 3)

export function buildRoom2(scene){
  buildRoom(scene, -28, M.r2wall, M.r2floor, true, true);

  // ── Columnas renacentistas (arquitectura estructural) ─────────────────────
  const archMat = M.r2wall;
  [[-7,-22],[7,-22],[-7,-34],[7,-34]].forEach(([cx,cz])=>{
    const col = cyl(.22,.26,4.6,12,M.white); col.position.set(cx,2.3,cz); add(scene, col);
    const cap = box(.72,.26,.72,M.white); cap.position.set(cx,4.7,cz); add(scene, cap);
    const base2 = box(.66,.20,.66,M.white); base2.position.set(cx,.10,cz); add(scene, base2);
  });

  // Arcos de entrada/salida
  [-2.5,2.5].forEach(sx=>{
    const col = cyl(.12,.14,3.6,10,archMat); col.position.set(sx,1.8,S_WALL_Z); add(scene, col);
    const colBase = cyl(.16,.18,.12,10,archMat); colBase.position.set(sx,.06,S_WALL_Z); add(scene, colBase);
    const colCap  = cyl(.15,.13,.10,10,archMat); colCap.position.set(sx,3.65,S_WALL_Z); add(scene, colCap);
  });
  const lintelS = box(5.4,.25,.4,archMat); lintelS.position.set(0,3.85,S_WALL_Z); add(scene, lintelS);

  [-2.5,2.5].forEach(sx=>{
    const col = cyl(.12,.14,3.6,10,archMat); col.position.set(sx,1.8,N_WALL_Z); add(scene, col);
    const colBase = cyl(.16,.18,.12,10,archMat); colBase.position.set(sx,.06,N_WALL_Z); add(scene, colBase);
    const colCap  = cyl(.15,.13,.10,10,archMat); colCap.position.set(sx,3.65,N_WALL_Z); add(scene, colCap);
  });
  const lintelN = box(5.4,.25,.4,archMat); lintelN.position.set(0,3.85,N_WALL_Z); add(scene, lintelN);

  // ── Mural de deforestación en pared sur (primera imagen al entrar) ────────
  // s2_mural_deforest.jpg: imagen impactante sobre la tala renacentista
  // Narración: "¿Cuántos bosques talados para llegar hasta aquí?"
  _buildDeforestMural(scene);

  // ── Cuadros de las narraciones ────────────────────────────────────────────
  // WEST wall
  makePainting(scene, -WX, 2.3, -23.0, Math.PI/2,
    'La Desacralización de la Naturaleza.png', DATA.r2[0]);

  makePainting(scene, -WX, 2.3, -33.0, Math.PI/2,
    'La Carabela y el Astillero.png', DATA.r2[2]);

  // EAST wall
  makePainting(scene, WX, 2.3, -28.0, -Math.PI/2,
    'La Revolución del Arado.png', DATA.r2[1]);

  // ── Antorchas renacentistas – doradas pero contenidas ────────────────────
  torch(-8, 3.6, -22.5, 0xffaa33, 1.3);
  torch( 8, 3.6, -25.5, 0xffaa33, 1.3);
  torch(-8, 3.6, -33.0, 0xffbb44, 1.1);
  torch( 8, 3.6, -30.5, 0xffaa33, 1.1);
}

function _buildDeforestMural(scene){
  const loader = getTextureLoader();
  const tex = loader.load(
    'imagenes/s2_mural_deforest.jpg',
    undefined, undefined,
    () => console.warn('[Room2] Mural s2_mural_deforest.jpg no encontrado')
  );
  tex.colorSpace = THREE.SRGBColorSpace;

  // DoubleSide → visible desde el corredor (al acercarse) y desde dentro
  // de la sala (al mirar hacia la entrada)
  const mat = new THREE.MeshStandardMaterial({
    map: tex,
    roughness: 0.85,
    emissive: new THREE.Color(0x0e0c04),
    emissiveIntensity: 0.14,
    side: THREE.DoubleSide,
  });

  // Cara interior de la pared sur (dentro de Room2):
  //   S_WALL_Z + T/2 - 0.006 = -18.85 + 0.175 - 0.006 ≈ -18.68
  // Dos alas flanqueando el arco de puerta (segmentos de 6u cada uno,
  // centrados en x=±6). Cada ala: 5.5u ancho × 3.6u alto.
  const MZ = S_WALL_Z + 0.17;   // -18.68
  const wingGeo = new THREE.PlaneGeometry(5.5, 3.6);

  const wingL = new THREE.Mesh(wingGeo, mat);
  wingL.position.set(-6.0, 2.5, MZ);
  scene.add(wingL);

  const wingR = new THREE.Mesh(wingGeo, mat);
  wingR.position.set( 6.0, 2.5, MZ);
  scene.add(wingR);

  // Luz ámbar fría sobre el mural – evoca "el brillo de la madera muerta"
  const ml = new THREE.PointLight(0xcc9933, 0.60, 9, 2);
  ml.position.set(0, 4.5, MZ + 1.5);
  scene.add(ml);
}
