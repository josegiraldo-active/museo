import * as THREE from 'three';
import { getTextureLoader } from '../core/assets.js';
import { hotspots } from './hotspots.js';

// ─── Painting dimensions (world units) ───────────────────────────────────────
const PW     = 3.8;   // canvas width
const PH     = 2.7;   // canvas height
const BORDER = 0.16;  // outer frame bar width
const INNER  = 0.09;  // inner moulding width
const DEPTH  = 0.18;  // total frame depth from wall

// ─── Material helpers ─────────────────────────────────────────────────────────
function fmat(hex, metalness = 0.55, roughness = 0.40) {
  return new THREE.MeshStandardMaterial({ color: hex, metalness, roughness });
}

// ─── Canvas label texture ─────────────────────────────────────────────────────
function makePlaqueTex(title) {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 88;
  const x = c.getContext('2d');

  // Background gradient
  const g = x.createLinearGradient(0, 0, 512, 0);
  g.addColorStop(0,   '#5c3d0a');
  g.addColorStop(0.5, '#8a5c14');
  g.addColorStop(1,   '#5c3d0a');
  x.fillStyle = g; x.fillRect(0, 0, 512, 88);

  // Border lines
  x.strokeStyle = '#d4aa28'; x.lineWidth = 2;
  x.strokeRect(4, 4, 504, 80);
  x.strokeStyle = 'rgba(212,170,40,0.35)'; x.lineWidth = 1;
  x.strokeRect(8, 8, 496, 72);

  // Text
  x.fillStyle = '#f0e0b0';
  x.font = 'bold 20px Georgia';
  x.textAlign = 'center'; x.textBaseline = 'middle';
  // Wrap long titles
  let txt = title;
  if (x.measureText(txt).width > 480) {
    const mid = Math.floor(txt.length / 2);
    const sp  = txt.lastIndexOf(' ', mid);
    const ln1 = txt.slice(0, sp);
    const ln2 = txt.slice(sp + 1);
    x.font = 'bold 18px Georgia';
    x.fillText(ln1, 256, 32);
    x.fillText(ln2, 256, 58);
  } else {
    x.fillText(txt, 256, 44);
  }

  return new THREE.CanvasTexture(c);
}

// ─── Main painting builder ────────────────────────────────────────────────────
export function makePainting(scene, x, y, z, rotY, imgFile, data) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  g.rotation.y = rotY;
  scene.add(g);

  const totalW = PW + 2 * (BORDER + INNER);
  const totalH = PH + 2 * (BORDER + INNER);

  // ── 1. Backing board (embedded in wall) ──────────────────────────────────
  const backMat = fmat(0x080806, 0, 0.98);
  const back = new THREE.Mesh(
    new THREE.BoxGeometry(totalW + 0.06, totalH + 0.06, DEPTH * 0.45),
    backMat
  );
  back.position.z = -DEPTH * 0.28;
  g.add(back);

  // ── 2. Outer frame bars (4 sides) ────────────────────────────────────────
  const outerMat = fmat(0x9a7820, 0.65, 0.32);
  [
    [totalW,  BORDER, DEPTH,   0, PH/2 + INNER + BORDER/2, 0],
    [totalW,  BORDER, DEPTH,   0, -(PH/2 + INNER + BORDER/2), 0],
    [BORDER, totalH,  DEPTH,  -(PW/2 + INNER + BORDER/2), 0, 0],
    [BORDER, totalH,  DEPTH,   PW/2 + INNER + BORDER/2,   0, 0],
  ].forEach(([w, h, d, px, py, pz]) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), outerMat);
    m.position.set(px, py, pz);
    g.add(m);
  });

  // ── 3. Corner accent blocks ────────────────────────────────────────────────
  const cornerMat = fmat(0xc0a025, 0.75, 0.28);
  const cs = BORDER + 0.01;
  [
    [ PW/2 + INNER + BORDER/2,  PH/2 + INNER + BORDER/2],
    [-(PW/2 + INNER + BORDER/2), PH/2 + INNER + BORDER/2],
    [ PW/2 + INNER + BORDER/2, -(PH/2 + INNER + BORDER/2)],
    [-(PW/2 + INNER + BORDER/2),-(PH/2 + INNER + BORDER/2)],
  ].forEach(([cx, cy]) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(cs, cs, DEPTH * 1.12), cornerMat);
    m.position.set(cx, cy, 0);
    g.add(m);
  });

  // ── 4. Inner moulding (darker recessed strip) ─────────────────────────────
  const innerMat = fmat(0x5a3c0c, 0.42, 0.62);
  [
    [PW + 2*INNER, INNER, DEPTH * 0.7,   0, PH/2 + INNER/2, 0],
    [PW + 2*INNER, INNER, DEPTH * 0.7,   0, -(PH/2 + INNER/2), 0],
    [INNER, PH,           DEPTH * 0.7,  -(PW/2 + INNER/2), 0, 0],
    [INNER, PH,           DEPTH * 0.7,   PW/2 + INNER/2,   0, 0],
  ].forEach(([w, h, d, px, py, pz]) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), innerMat);
    m.position.set(px, py, pz);
    g.add(m);
  });

  // ── 5. Painting canvas ────────────────────────────────────────────────────
  const loader = getTextureLoader();
  const tex = loader.load(
    'cuadros/' + imgFile,
    undefined, undefined,
    () => console.warn('[Painting] No se pudo cargar: ' + imgFile)
  );
  tex.colorSpace = THREE.SRGBColorSpace;

  const canvasMat = new THREE.MeshStandardMaterial({
    map: tex,
    roughness: 0.88,
    emissive: new THREE.Color(0x141412),
    emissiveIntensity: 0.22,   // autoluminancia para legibilidad mínima
  });
  const canvas = new THREE.Mesh(new THREE.PlaneGeometry(PW, PH), canvasMat);
  canvas.position.z = DEPTH / 2 + 0.006;
  g.add(canvas);

  // ── 6. Title plaque beneath frame ────────────────────────────────────────
  const plaqueTex = makePlaqueTex(data.title || '');
  plaqueTex.colorSpace = THREE.SRGBColorSpace;
  const plaqueMat = new THREE.MeshStandardMaterial({
    map: plaqueTex, metalness: 0.55, roughness: 0.38
  });
  const plaqueH = 0.20;
  const plaque = new THREE.Mesh(
    new THREE.BoxGeometry(PW * 0.58, plaqueH, 0.045),
    plaqueMat
  );
  plaque.position.set(0, -(PH/2 + INNER + BORDER + plaqueH/2 + 0.07), DEPTH * 0.22);
  g.add(plaque);

  // ── 7. Picture light – foco puntual estrecho sobre el cuadro ─────────────
  // Intensidad baja y rango corto para iluminar solo la obra, sin spill al techo
  const pl = new THREE.PointLight(0xfff0d0, 0.58, 3.8, 2.5);
  pl.position.set(0, PH / 2 + 0.80, 0.55);
  g.add(pl);

  // ── 8. Accent edge glow strip ─────────────────────────────────────────────
  // A thin emissive plane just behind the canvas edge to simulate gallery lighting halo
  const accentCol = new THREE.Color(data.acc || '#c9a227');
  const accentMat = new THREE.MeshBasicMaterial({
    color: accentCol,
    transparent: true,
    opacity: 0.08,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const accentPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(PW + 0.24, PH + 0.24),
    accentMat
  );
  accentPlane.position.z = DEPTH / 2 + 0.003;
  g.add(accentPlane);

  // ── 9. Hotspot registration ───────────────────────────────────────────────
  // hsMesh = null  → no pulsing orb
  // repr  = canvas → slight hover scale on the canvas face
  g.userData = {
    ...data,
    isHotspot:  true,
    hsMesh:     null,
    mat:        null,
    haloMesh:   null,
    repr:       canvas,
  };
  g.traverse(child => {
    if (child.isMesh) child.userData = g.userData;
  });
  hotspots.push(g);

  return g;
}
