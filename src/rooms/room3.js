import * as THREE from 'three';
import { buildRoom } from './corridors.js';
import { M, getTextureLoader } from '../core/assets.js';
import { DATA } from '../data/content.js';
import { makePainting } from '../props/paintings.js';
import { torch } from '../core/scene.js';

const WX = 8.98;

// Posición de la pared norte (final de sala)
const N_WALL_Z = -56 - 9.15;   // -65.15
const MURAL_Z  = N_WALL_Z + 0.19;  // superficie interior de la pared

export function buildRoom3(scene){
  // Sala III = muros chamuscados / suelo polvoriento → crisis ambiental europea, Capítulo 9
  //   Sala I  = piedra medieval      → colapso romano / descanso medieval
  //   Sala II = mármol renacentista  → burguesía, roturaciones y comercio
  //   Sala III = chamuscado / seco   → límites ambientales, hambruna, Peste Negra
  buildRoom(scene, -56, M.r3wR, M.r3fR, true, false,
    { left: M.r3fR, right: M.r3fR },
    { left: M.r3wR, right: M.r3wR }
  );

  // ── Cuadros ──────────────────────────────────────────────────────────────
  // WEST wall – agotamiento del suelo y represión del conocimiento
  makePainting(scene, -WX, 2.3, -50.0, Math.PI/2,
    'El Cansancio de la Tierra Europea.png', DATA.r3[0]);

  makePainting(scene, -WX, 2.3, -62.0, Math.PI/2,
    'El Freno de la Ciencia y las Iglesias Inconclusas.png', DATA.r3[1]);

  // EAST wall – la Némesis: Peste Negra y colapso civilizatorio
  makePainting(scene, WX, 2.3, -56.0, -Math.PI/2,
    'La Némesis de la Naturaleza.png', DATA.r3[2]);

  // ── Mural en pared norte (clímax narrativo) ─────────────────────────────
  _buildMural(scene);

  // ── Antorchas de crisis – luz ámbar mortecina, evoca hambruna y abandono ──
  torch(-8, 3.6, -50.0, 0x994400, 0.70);
  torch(-8, 3.6, -62.5, 0x7a3300, 0.55);
  torch( 8, 3.6, -52.5, 0xaa5500, 0.75);
  torch( 8, 3.6, -60.0, 0x883300, 0.60);
}

function _buildMural(scene){
  // Textura del mural
  const loader = getTextureLoader();
  const muralTex = loader.load(
    'imagenes/s1_wall_stone_mossy_1k.jpg',
    undefined, undefined,
    () => console.warn('[Room3] s1_wall_stone_mossy_1k.jpg no encontrado')
  );
  muralTex.colorSpace = THREE.SRGBColorSpace;

  // El mural ocupa casi toda la pared norte (18 × 5)
  // Dejamos un margen de piedra visible en bordes
  const muralMat = new THREE.MeshStandardMaterial({
    map: muralTex,
    roughness: 0.92,
    emissive: new THREE.Color(0x0c0402),
    emissiveIntensity: 0.12,
  });
  const mural = new THREE.Mesh(
    new THREE.PlaneGeometry(16.0, 4.2),
    muralMat
  );
  mural.position.set(0, 2.6, MURAL_Z);
  scene.add(mural);

  // ── Luces del mural: ámbar mortecino → decadencia, hambruna y abandono ──
  const lL = new THREE.PointLight(0x994400, 0.75, 9, 2.2);
  lL.position.set(-5, 4.8, MURAL_Z + 1.5);
  scene.add(lL);

  const lR = new THREE.PointLight(0xaa4400, 0.75, 9, 2.2);
  lR.position.set( 5, 4.8, MURAL_Z + 1.5);
  scene.add(lR);

  const lC = new THREE.PointLight(0x773300, 0.45, 6, 2);
  lC.position.set(0, 1.2, MURAL_Z + 2.0);
  scene.add(lC);
}
