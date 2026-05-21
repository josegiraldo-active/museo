import { PointerLockControls } from 'three/addons/controls/PointerLockControls.js';

let controls;
let state = 'INTRO'; // INTRO | PLAYING | VIEWING | RESUME | PAUSED

export function initControls(camera, domElement){
  controls = new PointerLockControls(camera, domElement);

  controls.addEventListener('lock', () => {
    state = 'PLAYING';
    document.body.classList.add('playing');
    document.getElementById('paused')?.classList.remove('on');
    document.getElementById('resume')?.classList.remove('on');
  });

  controls.addEventListener('unlock', () => {
    if(state === 'VIEWING') return;
    state = 'PAUSED';
    document.body.classList.remove('playing', 'hovered');
    document.getElementById('paused')?.classList.add('on');
  });

  return controls;
}

export function getControls(){ return controls; }
export function getState(){ return state; }
export function setState(s){ state = s; }

export function isLocked(){ return controls?.isLocked || false; }

export function tryLock(){
  if(location.protocol === 'file:'){
    alert('El navegador bloquea el acceso al mouse cuando abres archivos locales (file://).\n\nPara jugar usa un servidor local:\n• VS Code + Live Server\n• npx serve .\n• python -m http.server 8000');
    return false;
  }
  try {
    controls.lock();
  } catch(e) {
    console.warn('[Controls] Pointer lock denied:', e.message);
    return false;
  }
  return true;
}
