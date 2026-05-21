import { buildRoom } from './corridors.js';
import { M } from '../core/assets.js';
import { DATA } from '../data/content.js';
import { makePainting } from '../props/paintings.js';
import { torch } from '../core/scene.js';

// Wall x offsets (just inside each wall surface)
const WX = 8.98;

export function buildRoom1(scene){
  buildRoom(scene, 0, M.r1wall, M.r1floor, false, true);

  // ── Cuadros ──────────────────────────────────────────────────────────────
  // WEST wall (x = -WX, rotY = +π/2 → faces east/player)
  makePainting(scene, -WX, 2.3,  5.0, Math.PI/2,
    'La Máquina que se Rompió.png', DATA.r1[0]);

  makePainting(scene, -WX, 2.3, -3.5, Math.PI/2,
    'El Fin del Descanso.png', DATA.r1[2]);

  // EAST wall (x = +WX, rotY = -π/2 → faces west/player)
  makePainting(scene, WX, 2.3,  1.5, -Math.PI/2,
    'El Bosque que Regresó.png', DATA.r1[1]);

  // ── Antorchas ─────────────────────────────────────────────────────────────
  torch(-8, 3.6,  5.5, 0xff8833, 2.2);
  torch( 8, 3.6,  1.5, 0xff8833, 2.0);
  torch(-8, 3.6, -4.0, 0xff7722, 1.8);
  torch( 8, 3.6, -7.0, 0xff8833, 1.8);
}
