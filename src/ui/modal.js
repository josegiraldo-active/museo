import { setState, getState } from '../core/controls.js';
import { stopNarration, speakNarration, toggleNarration, getNarrationState } from '../core/audio.js';

const modal    = document.getElementById('modal');
const resumeEl = document.getElementById('resume');
const hslabelEl = document.getElementById('hslabel');

// ── Abre el modal con los datos de la narración ───────────────────────────────
export function openModal(data){
  setState('VIEWING');
  document.body.classList.remove('playing','hovered');
  hslabelEl.classList.remove('show');

  modal.style.setProperty('--acc', data.acc);
  document.getElementById('micon').textContent  = data.icon  || '🖼️';
  document.getElementById('mtitle').textContent = data.title || '';
  document.getElementById('mchap').textContent  = data.chap  || '';
  document.getElementById('mbody').innerHTML    = data.body  || '';
  document.getElementById('mquote').textContent = data.quote || '';

  // Resetea el botón play/pause al estado "reproduciendo"
  _updatePlayPauseBtn('playing');

  modal.classList.add('open');
  speakNarration(data);
}

// ── Cierra el modal y muestra el overlay de reanudación ───────────────────────
export function closeModal(){
  modal.classList.remove('open');
  stopNarration();
  setState('RESUME');
  document.body.classList.remove('playing','hovered');
  resumeEl.classList.add('on');
}

// ── Actualiza el botón play/pause del modal según el estado del audio ─────────
function _updatePlayPauseBtn(state){
  const btn = document.getElementById('mplaypause');
  if(!btn) return;
  if(state === 'paused'){
    btn.textContent = '▶  Reanudar';
    btn.setAttribute('aria-label', 'Reanudar narración');
  } else if(state === 'playing'){
    btn.textContent = '⏸  Pausar';
    btn.setAttribute('aria-label', 'Pausar narración');
  } else {
    btn.textContent = '▶  Reproducir';
    btn.setAttribute('aria-label', 'Reproducir narración');
  }
}

// ── Inicializa los event listeners del modal ──────────────────────────────────
export function initModalUI(controls){

  // Botón play/pause
  document.getElementById('mplaypause').addEventListener('click', e => {
    e.stopPropagation();
    toggleNarration();
    // El estado real lo gestiona audio.js via _syncUI()
    // pero también actualizamos el botón del modal aquí
    requestAnimationFrame(()=> _updatePlayPauseBtn(getNarrationState()));
  });

  // Botón cerrar — idéntico a pulsar ESC: muestra el overlay de reanudación
  document.getElementById('mclose').addEventListener('click', ()=>{
    closeModal();
  });

  // Botón parar desde el audiobox
  document.getElementById('abstop')?.addEventListener('click', e => {
    e.stopPropagation();
    stopNarration();
  });

  // Botón play/pause desde el audiobox
  document.getElementById('abplaypause')?.addEventListener('click', e => {
    e.stopPropagation();
    toggleNarration();
    requestAnimationFrame(()=> _updatePlayPauseBtn(getNarrationState()));
  });

  // ESC cierra el modal (igual que el botón)
  document.addEventListener('keydown', e => {
    if(e.code === 'Escape' && getState() === 'VIEWING'){
      closeModal();
    }
  });
}
