import * as THREE from 'three';
import { M } from '../core/assets.js';

function wt(ctx,text,cx,y,maxW,lh){
  const words=text.split(' '); let line='', cy=y;
  for(const w of words){
    const t=line+w+' ';
    if(ctx.measureText(t).width>maxW && line){ ctx.fillText(line.trim(),cx,cy); line=w+' '; cy+=lh; }
    else line=t;
  }
  if(line.trim()) ctx.fillText(line.trim(),cx,cy);
}

export function muralPeste(){
  const c=document.createElement('canvas'); c.width=768; c.height=1024;
  const x=c.getContext('2d');
  const g=x.createLinearGradient(0,0,0,1024); g.addColorStop(0,'#1a0808'); g.addColorStop(1,'#080303');
  x.fillStyle=g; x.fillRect(0,0,768,1024);
  x.strokeStyle='#5cbf82'; x.lineWidth=6; x.strokeRect(14,14,740,996);
  x.strokeStyle='rgba(92,191,130,.2)'; x.lineWidth=1; x.strokeRect(22,22,724,980);
  x.fillStyle='#5cbf82'; x.font='bold 28px Georgia'; x.textAlign='center';
  x.fillText('LA GRAN PESTILENCIA',384,70);
  x.fillStyle='#6a5040'; x.font='italic 19px Georgia';
  x.fillText('1347 — 1353 d.C.',384,98);
  x.fillStyle='rgba(92,191,130,.4)'; x.fillRect(80,112,608,1);
  x.fillStyle='#111';
  x.beginPath(); x.moveTo(250,180); x.lineTo(520,180); x.lineTo(500,480); x.lineTo(270,480); x.closePath(); x.fill();
  x.beginPath(); x.ellipse(384,165,42,36,0,0,Math.PI*2); x.fillStyle='#1a1208'; x.fill();
  x.beginPath(); x.moveTo(355,175); x.lineTo(413,175); x.lineTo(384,230); x.closePath(); x.fillStyle='#2a200c'; x.fill();
  x.fillStyle='#0a0a0a'; x.fillRect(340,118,88,14);
  x.beginPath(); x.moveTo(356,100); x.lineTo(412,100); x.lineTo(420,118); x.lineTo(348,118); x.closePath(); x.fill();
  x.strokeStyle='#3a2a10'; x.lineWidth=5; x.beginPath(); x.moveTo(512,200); x.lineTo(540,470); x.stroke();
  x.strokeStyle='rgba(180,30,30,.5)'; x.lineWidth=4;
  x.beginPath(); x.moveTo(384,260); x.lineTo(384,380); x.moveTo(320,320); x.lineTo(448,320); x.stroke();
  [[180,540],[300,560],[420,545],[550,555],[670,540]].forEach(([sx,sy])=>{
    x.beginPath(); x.ellipse(sx,sy,24,20,0,0,Math.PI*2); x.fillStyle='#2a2018'; x.fill();
    x.fillStyle='#151008'; x.fillRect(sx-8,sy+6,6,10); x.fillRect(sx+2,sy+6,6,10);
  });
  x.fillStyle='#8a1a1a'; x.font='bold 56px Georgia'; x.textAlign='center';
  x.fillText('1/3 — 1/2',384,670);
  x.fillStyle='#8a8070'; x.font='italic 22px Georgia';
  x.fillText('de la población europea pereció',384,706);
  x.fillText('en menos de seis años',384,732);
  x.fillStyle='rgba(92,191,130,.3)'; x.fillRect(80,755,608,1);
  x.fillStyle='#5a5040'; x.font='18px Georgia';
  wt(x,'El deterioro ambiental creó las condiciones: hambruna por suelos agotados → desnutrición → colapso inmunológico → pandemia.',384,785,660,24);
  x.fillStyle='rgba(92,191,130,.5)'; x.font='italic 16px Georgia';
  x.fillText('— Ángel Maya, Capítulo 7',384,870);
  return new THREE.CanvasTexture(c);
}

export function muralVentana(){ return M.sail.map; } // placeholder if external image missing
export function muralQuote(){ return M.sail.map; }   // placeholder if external image missing

export function panelTex(icon,title,teaser,acc){
  const c=document.createElement('canvas'); c.width=512; c.height=700;
  const x=c.getContext('2d');
  const g=x.createLinearGradient(0,0,0,700); g.addColorStop(0,'#060e0a'); g.addColorStop(1,'#030606');
  x.fillStyle=g; x.fillRect(0,0,512,700);
  x.strokeStyle=acc; x.lineWidth=5; x.strokeRect(12,12,488,676);
  x.strokeStyle=acc+'30'; x.lineWidth=1; x.strokeRect(20,20,472,660);
  x.fillStyle=acc; x.fillRect(60,68,392,1.5);
  x.font='90px serif'; x.textAlign='center'; x.textBaseline='middle'; x.fillText(icon,256,190);
  x.fillStyle=acc+'40'; x.fillRect(60,258,392,1);
  x.fillStyle='#f4e8c1'; x.font='bold 33px Georgia'; x.textBaseline='top'; x.textAlign='center';
  wt(x,title,256,280,430,40);
  x.fillStyle=acc+'99'; x.font='italic 19px Georgia';
  wt(x,teaser,256,415,430,26);
  x.fillStyle='#3a3828'; x.font='15px monospace';
  x.fillText('─  CLIC PARA LEER  ─',256,648);
  return new THREE.CanvasTexture(c);
}

export function makeMural(texFn, pos, rotY, w, h){
  const mat = new THREE.MeshStandardMaterial({
    map: texFn(), roughness: .9,
    emissive: new THREE.Color(0x111111),
    emissiveIntensity: .05
  });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w||4, h||5), mat);
  m.position.set(...pos); m.rotation.y = rotY;
  return m;
}
