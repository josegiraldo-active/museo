import { ROOMS_INFO, getZone } from '../core/config.js';

const rnameEl = document.getElementById('rname');
const d1El = document.getElementById('d1');
const d2El = document.getElementById('d2');
const d3El = document.getElementById('d3');
const bannerEl = document.getElementById('banner');
let lastZone = '';

export function updateHUD(z){
  const zone = getZone(z);
  const info = ROOMS_INFO[zone];
  if(!info) return;
  rnameEl.textContent = info.name;
  [d1El,d2El,d3El].forEach(d=>d.classList.remove('on'));
  if(zone==='R1') d1El.classList.add('on');
  if(zone==='R2') d2El.classList.add('on');
  if(zone==='R3') d3El.classList.add('on');
  document.documentElement.style.setProperty('--room-acc', info.acc);

  if(zone !== lastZone){
    lastZone = zone;
    if(info.sub){
      document.getElementById('bsub').textContent = info.sub;
      document.getElementById('btitle').textContent = info.title;
      bannerEl.classList.add('show');
      clearTimeout(bannerEl._t);
      bannerEl._t = setTimeout(()=>bannerEl.classList.remove('show'), 3500);
    }
    return zone; // signal zone change
  }
  return null;
}

export function getLastZone(){ return lastZone; }
