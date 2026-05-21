let aud = null;
const rGains = [];
let currentAudio   = null;   // HTMLAudioElement
let isSpeaking     = false;
let isPaused       = false;
let usingSynthesis = false;
let lastData       = null;   // último data para replay

// ── Sincroniza todos los botones play/pause en la UI ─────────────────────────
function _syncUI(){
  const paused  = isPaused;
  const active  = isSpeaking;

  // Modal
  const mBtn = document.getElementById('mplaypause');
  if(mBtn){
    if(!active && !paused){
      mBtn.textContent = '▶ Reproducir';
    } else if(paused){
      mBtn.textContent = '▶ Reanudar';
    } else {
      mBtn.textContent = '⏸ Pausar';
    }
  }

  // Audiobox icon
  const abBtn = document.getElementById('abplaypause');
  if(abBtn) abBtn.textContent = (active && !paused) ? '⏸' : '▶';
}

export function initAudio(){
  if(aud) return aud;
  aud = new (window.AudioContext || window.webkitAudioContext)();
  const master = aud.createGain();
  master.gain.value = 0.07;
  master.connect(aud.destination);

  // Sala 1: drone medieval
  [[40,.1],[80,.06],[120,.03]].forEach(([f,g])=>{
    const o = aud.createOscillator();
    const gn = aud.createGain();
    const fl = aud.createBiquadFilter();
    fl.type = 'lowpass';
    fl.frequency.value = 220;
    o.type = 'sawtooth';
    o.frequency.value = f;
    gn.gain.value = g;
    o.connect(fl);
    fl.connect(gn);
    gn.connect(master);
    o.start();
    if(f===40) rGains[0] = gn;
  });

  // Sala 2: triángulo renacentista
  const o2 = aud.createOscillator();
  const g2 = aud.createGain();
  o2.type = 'triangle';
  o2.frequency.value = 220;
  g2.gain.value = 0;
  o2.connect(g2); g2.connect(master); o2.start();
  rGains[1] = g2;

  // Sala 3: disonancia tensa
  const o3a = aud.createOscillator();
  const o3b = aud.createOscillator();
  const g3  = aud.createGain();
  o3a.type = 'sawtooth'; o3b.type = 'sawtooth';
  o3a.frequency.value = 55; o3b.frequency.value = 58.27;
  g3.gain.value = 0;
  o3a.connect(g3); o3b.connect(g3); g3.connect(master);
  o3a.start(); o3b.start();
  rGains[2] = g3;

  return aud;
}

let lastAudRoom = -1;
export function setRoomAudio(r){
  if(!aud || r === lastAudRoom) return;
  lastAudRoom = r;
  rGains.forEach((g,i)=>{
    if(g) g.gain.linearRampToValueAtTime(i===r ? 0.09 : 0, aud.currentTime + 1.8);
  });
}

export function setR3Intensity(val, rampSec = 0.4){
  if(!aud || !rGains[2]) return;
  rGains[2].gain.linearRampToValueAtTime(val, aud.currentTime + rampSec);
}

// ── Control de narración ──────────────────────────────────────────────────────

export function stopNarration(){
  if(currentAudio){
    currentAudio.pause();
    currentAudio = null;
  }
  if(usingSynthesis && window.speechSynthesis){
    window.speechSynthesis.cancel();
  }
  isSpeaking     = false;
  isPaused       = false;
  usingSynthesis = false;
  const box = document.getElementById('audiobox');
  if(box){ box.classList.remove('on', 'paused'); }
  _syncUI();
}

export function pauseNarration(){
  if(!isSpeaking || isPaused) return;
  if(usingSynthesis){
    window.speechSynthesis?.pause();
  } else {
    currentAudio?.pause();
  }
  isPaused = true;
  document.getElementById('audiobox')?.classList.add('paused');
  _syncUI();
}

export function resumeNarration(){
  if(!isPaused) return;
  if(usingSynthesis){
    window.speechSynthesis?.resume();
  } else {
    currentAudio?.play();
  }
  isPaused = false;
  document.getElementById('audiobox')?.classList.remove('paused');
  _syncUI();
}

// Play/pause toggle; si está detenido relanza con los últimos datos
export function toggleNarration(){
  if(isPaused){
    resumeNarration();
  } else if(isSpeaking){
    pauseNarration();
  } else if(lastData){
    speakNarration(lastData);
  }
}

export function getNarrationState(){
  if(!isSpeaking && !isPaused) return 'stopped';
  if(isPaused) return 'paused';
  return 'playing';
}

export function speakNarration(data){
  stopNarration();
  if(!data.narracion) return;
  lastData = data;

  if(data.audioPath){
    const a = new Audio(data.audioPath);
    a.addEventListener('ended', ()=>{
      isSpeaking = false;
      isPaused   = false;
      document.getElementById('audiobox')?.classList.remove('on');
      _syncUI();
    });
    a.addEventListener('error', ()=> speakWithSynthesis(data.narracion, data.acc));
    currentAudio   = a;
    usingSynthesis = false;
    a.play().catch(()=> speakWithSynthesis(data.narracion, data.acc));
    isSpeaking = true;
    const box = document.getElementById('audiobox');
    if(box){ box.classList.add('on'); box.style.setProperty('--acc', data.acc); }
    _syncUI();
    return;
  }
  speakWithSynthesis(data.narracion, data.acc);
}

function speakWithSynthesis(text, acc){
  if(!window.speechSynthesis) return;
  const u = new SpeechSynthesisUtterance(text);
  u.lang  = 'es-ES';
  u.rate  = 0.92;
  u.pitch = 0.95;
  const voices = window.speechSynthesis.getVoices();
  const v = voices.find(voice => voice.lang.startsWith('es'));
  if(v) u.voice = v;
  u.onend = ()=>{
    isSpeaking = false; isPaused = false;
    document.getElementById('audiobox')?.classList.remove('on');
    _syncUI();
  };
  u.onerror = ()=>{
    isSpeaking = false; isPaused = false;
    document.getElementById('audiobox')?.classList.remove('on');
    _syncUI();
  };
  window.speechSynthesis.speak(u);
  isSpeaking     = true;
  usingSynthesis = true;
  const box = document.getElementById('audiobox');
  if(box){ box.classList.add('on'); box.style.setProperty('--acc', acc); }
  _syncUI();
}

export function getAudioCtx(){ return aud; }
export function getIsSpeaking(){ return isSpeaking; }
