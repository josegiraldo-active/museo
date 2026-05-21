import { setState, getState, tryLock, getControls } from '../core/controls.js';
import { initAudio } from '../core/audio.js';

const overlay = document.getElementById('overlay');
const resumeEl = document.getElementById('resume');
const pausedEl = document.getElementById('paused');

export function initOverlayUI(){
  document.getElementById('start-btn').addEventListener('click', e=>{
    e.stopPropagation();
    if(location.protocol==='file:'){
      alert('Para entrar al museo necesitas usar un servidor local, no abrir el archivo directamente desde el disco.\n\nOpciones rápidas:\n• VS Code: extensión "Live Server" y luego "Open with Live Server".\n• Terminal: npx serve .\n• Terminal: python -m http.server 8000');
      return;
    }
    overlay.style.opacity = '0';
    setTimeout(()=> overlay.style.display = 'none', 800);
    tryLock();
  });

  resumeEl.addEventListener('click', ()=>{
    if(getState()==='RESUME') tryLock();
  });
  pausedEl.addEventListener('click', ()=>{
    if(getState()==='PAUSED') tryLock();
  });

  document.addEventListener('click', e=>{
    const state = getState();
    if(state==='INTRO'){
      if(e.target.closest('#overlay')) return;
      tryLock();
      return;
    }
    if(state==='RESUME' || state==='PAUSED'){
      tryLock();
    }
  });
}

export function onControlsLock(){
  initAudio();
}
