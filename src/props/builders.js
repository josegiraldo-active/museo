import * as THREE from 'three';
import { box, cyl, cone, sph, grp } from '../utils/geometry.js';
import { M } from '../core/assets.js';

export function stoneM(col,r){ return new THREE.MeshStandardMaterial({color:col,roughness:r||.95,metalness:.0}); }

export function makeDeadTree(scene, x, z){
  const g = grp(scene); g.position.set(x,0,z);
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0,0,0), new THREE.Vector3(.1,.8,.05),
    new THREE.Vector3(-.05,1.6,-.1), new THREE.Vector3(.15,2.4,.08)
  ]);
  const trunkGeo = new THREE.TubeGeometry(curve,12,.14,8,false);
  g.add(new THREE.Mesh(trunkGeo, M.darkWood));
  const branches=[
    {pts:[new THREE.Vector3(.15,2.4,.08),new THREE.Vector3(.5,2.8,.2),new THREE.Vector3(.8,2.6,.1)],r:.04},
    {pts:[new THREE.Vector3(-.05,1.6,-.1),new THREE.Vector3(-.5,1.9,-.3),new THREE.Vector3(-.7,1.7,-.2)],r:.03},
    {pts:[new THREE.Vector3(.1,.8,.05),new THREE.Vector3(.4,1.1,.3),new THREE.Vector3(.6,.9,.35)],r:.025},
    {pts:[new THREE.Vector3(.08,1.2,-.05),new THREE.Vector3(.1,1.5,-.4),new THREE.Vector3(-.1,1.4,-.5)],r:.03}
  ];
  branches.forEach(b=>{
    const bc = new THREE.CatmullRomCurve3(b.pts);
    const bGeo = new THREE.TubeGeometry(bc,8,b.r,6,false);
    g.add(new THREE.Mesh(bGeo, M.darkWood));
  });
  return g;
}

export function makeLiveTree(scene, x, z, h, col){
  const g = grp(scene); g.position.set(x,0,z);
  const treeH = h || 2.5;
  const trunk = cyl(.1,.14,treeH,8,M.darkWood); trunk.position.y=treeH/2; g.add(trunk);
  [[-.2,treeH*.3,.1],[.15,treeH*.25,-.12],[-.08,treeH*.35,-.08]].forEach(([rx,ry,rz])=>{
    const rc = new THREE.CatmullRomCurve3([new THREE.Vector3(0,ry,0),new THREE.Vector3(rx*.5,ry*.6,rz*.5),new THREE.Vector3(rx,0,rz)]);
    g.add(new THREE.Mesh(new THREE.TubeGeometry(rc,6,.025,4,false), M.darkWood));
  });
  const foliageMat = stoneM(col||0x2a6a2a,.9);
  [[0,treeH,0,.9],[.5,treeH-.5,.3,.7],[-.45,treeH-.45,-.25,.65],[.25,treeH+.15,-.15,.55],[-.2,treeH-.2,.35,.5],[.4,treeH-.3,-.2,.45]].forEach(([fx,fy,fz,r])=>{
    const f = new THREE.Mesh(new THREE.SphereGeometry(r,10,10), foliageMat);
    f.position.set(fx,fy,fz); g.add(f);
  });
  return g;
}

export function makeMedievalTown(scene){
  const g = grp(scene); g.position.set(0,0,0);
  const ped = new THREE.Mesh(new THREE.CylinderGeometry(4.5,4.8,1.0,24), M.dkstone); ped.position.y=.5; ped.castShadow=true; ped.receiveShadow=true; g.add(ped);
  const pedMid = new THREE.Mesh(new THREE.CylinderGeometry(4.2,4.5,.15,24), M.stone); pedMid.position.y=1.075; g.add(pedMid);
  const base = new THREE.Mesh(new THREE.CylinderGeometry(4.0,4.0,.1,24), M.stone); base.position.y=1.2; g.add(base);
  const S=1.4;
  const terracotta=stoneM(0x8a4030,.9), dkterracotta=stoneM(0x6a3020,.9);
  for(let i=0;i<8;i++){
    const a=i/8*Math.PI*2;
    const wall = box(.28*S,.98*S,1.54*S, M.stone);
    wall.position.set(Math.cos(a)*2.2*S,(.75+.35)*S,Math.sin(a)*2.2*S);
    wall.rotation.y=-a; g.add(wall);
  }
  for(let i=0;i<4;i++){
    const a=i/4*Math.PI*2+Math.PI/4;
    const twr = cyl(.31*S,.35*S,1.33*S,10,M.stone); twr.position.set(Math.cos(a)*2.15*S,(1.3+.35)*S,Math.sin(a)*2.15*S); g.add(twr);
    const cap = cone(.39*S,.56*S,8,terracotta); cap.position.set(Math.cos(a)*2.15*S,(1.85+.35)*S,Math.sin(a)*2.15*S); g.add(cap);
  }
  const nav = box(.98*S,1.68*S,.98*S,M.dkstone); nav.position.set(0,(1.0+.35)*S,0); g.add(nav);
  const techo = cone(.77*S,.98*S,4,terracotta); techo.position.set(0,(1.65+.35)*S,0); techo.rotation.y=Math.PI/4; g.add(techo);
  const torre = box(.31*S,2.8*S,.31*S,M.stone); torre.position.set(-.45*S,(1.35+.35)*S,.15*S); g.add(torre);
  const torreTop = cone(.22*S,.56*S,4,terracotta); torreTop.position.set(-.45*S,(2.4+.35)*S,.15*S); torreTop.rotation.y=Math.PI/4; g.add(torreTop);
  [[-1,-.8],[.8,-.7],[-.7,.9],[1.1,.5],[-.3,-1.3]].forEach(([hx,hz])=>{
    const house = box(.56*S,.56*S,.56*S,M.stone); house.position.set(hx*S,(0.65+.35)*S,hz*S); g.add(house);
    const hRoof = cone(.45*S,.39*S,4,dkterracotta); hRoof.position.set(hx*S,(.88+.35)*S,hz*S); hRoof.rotation.y=Math.PI/4; g.add(hRoof);
  });
  const skullPed = cyl(.18*S,.18*S,.25*S,8,M.stone); skullPed.position.set(0,(1.8+.35)*S,0); g.add(skullPed);
  const skull = sph(.25*S,M.bone); skull.position.set(0,(2.3+.35)*S,0); g.add(skull);
  const eye1 = box(.07*S,.055*S,.07*S,M.dkstone); eye1.position.set(-.1*S,.04*S,.18*S); skull.add(eye1);
  const eye2 = box(.07*S,.055*S,.07*S,M.dkstone); eye2.position.set(.1*S,.04*S,.18*S); skull.add(eye2);
  [[2.2,0],[0,2.2],[-2.2,0],[0,-2.2]].forEach(([tx,tz])=>{
    const torchBase = cyl(.04*S,.04*S,.15*S,6,M.darkWood); torchBase.position.set(tx*S,1.35,tz*S); g.add(torchBase);
    const flame = new THREE.Mesh(new THREE.SphereGeometry(.035*S,6,6), new THREE.MeshBasicMaterial({color:0xffaa22}));
    flame.position.set(tx*S,1.52,tz*S); g.add(flame);
  });
  return g;
}

export function makeCaravel(scene){
  const g = grp(scene); g.position.set(0,0,-28);
  const hull = box(2,0.7,6,M.darkWood); hull.position.y=.35; g.add(hull);
  const prow = box(1.4,.5,1.2,M.darkWood); prow.position.set(0,.35,-3.3); prow.rotation.x=.25; g.add(prow);
  const stern = box(1.8,.9,0.8,M.darkWood); stern.position.set(0,.65,3); g.add(stern);
  const deck = box(1.9,.12,5.6,M.wood); deck.position.y=.78; g.add(deck);
  [[0,4.2,-0.5],[0,3.2,1.8],[0,2.4,2.9]].forEach(([mx,mh,mz])=>{
    const mast = cyl(.055,.065,mh,8,M.darkWood); mast.position.set(mx,mh/2+.85,mz); g.add(mast);
    const yard = box(mh*.55,.06,.06,M.darkWood); yard.position.set(0,mh*.42+.85,mz); g.add(yard);
    const sail = new THREE.Mesh(new THREE.PlaneGeometry(mh*.5,mh*.4), M.sail);
    sail.position.set(0,mh*.22+.85,mz); sail.rotation.y=Math.PI/2; g.add(sail);
  });
  const flag = new THREE.Mesh(new THREE.PlaneGeometry(.4,.3), new THREE.MeshBasicMaterial({color:0xaa2020,side:THREE.DoubleSide}));
  flag.position.set(0,4.7,-.5); flag.rotation.y=.5; g.add(flag);
  return g;
}

export function makeAstrolabe(scene, x, z){
  const g = grp(scene); g.position.set(x,1.4,z); g.rotation.x=-.35; g.rotation.z=.2;
  g.scale.set(1.3,1.3,1.3);
  const mat = M.gold;
  [1,.72,.45].forEach((r,i)=>{
    const ring = new THREE.Mesh(new THREE.TorusGeometry(r,.04,10,36), mat); ring.rotation.x=Math.PI/2; g.add(ring);
    if(i>0){ const inner = new THREE.Mesh(new THREE.TorusGeometry(r,.03,10,28), mat); inner.rotation.x=Math.PI/2-i*.4; g.add(inner); }
  });
  const ptr = box(.05,.05,1.1,mat); ptr.rotation.z=Math.PI/2; g.add(ptr);
  for(let i=0;i<24;i++){
    const a=i*Math.PI/12;
    const tick = box(.02,.006,.006,mat);
    tick.position.set(Math.cos(a)*1.0,Math.sin(a)*1.0,0); g.add(tick);
  }
  const stand = cyl(.05,.07,1.0,10,M.darkWood); stand.position.y=-1.1; g.rotation.x=0; g.add(stand);
  const base = cyl(.38,.42,.12,14,M.dkstone); base.position.y=-1.7; g.add(base);
  g.rotation.x=-.3;
  return g;
}

export function makeGlobe(scene, x, z){
  const g = grp(scene); g.position.set(x,0,z); g.scale.set(1.3,1.3,1.3);
  const globeMat = new THREE.MeshStandardMaterial({color:0x2a5a7a,roughness:.6,metalness:.1});
  const globe = sph(.55,globeMat); globe.position.y=1.6; g.add(globe);
  const landMat = new THREE.MeshStandardMaterial({color:0x3a8a5a,roughness:.8,metalness:0});
  [[.3,1.9,.2],[.1,1.75,.4],[-.2,1.65,.3],[.4,1.5,.1],[-.1,1.4,.45]].forEach(([lx,ly,lz])=>{
    const land = sph(.12,landMat); land.position.set(lx,ly,lz); land.scale.set(1.2,.6,.8); globe.add(land);
  });
  [0,Math.PI/3,2*Math.PI/3].forEach(a=>{
    const ring = new THREE.Mesh(new THREE.TorusGeometry(.56,.015,8,28), M.gold);
    ring.rotation.y=a; ring.position.y=1.6; g.add(ring);
  });
  const eq = new THREE.Mesh(new THREE.TorusGeometry(.56,.015,8,28), M.gold); eq.position.y=1.6; eq.rotation.x=Math.PI/2; g.add(eq);
  const eqBand = cyl(.57,.57,.015,28,M.gold); eqBand.position.y=1.6; g.add(eqBand);
  const stand = cyl(.04,.05,1.3,10,M.darkWood); stand.position.y=.65; g.add(stand);
  const base = cyl(.3,.35,.1,14,M.dkstone); base.position.y=.05; g.add(base);
  const base2 = cyl(.22,.25,.08,14,M.dkstone); base2.position.y=.15; g.add(base2);
  const ring2 = new THREE.Mesh(new THREE.TorusGeometry(.62,.03,8,28), M.dkstone); ring2.rotation.x=Math.PI/6; ring2.position.y=1.6; g.add(ring2);
  return g;
}

export function makeBooks(scene, x, y, z){
  const g = grp(scene); g.position.set(x,y,z);
  const cols=[0x4a3828,0x283848,0x3a4830,0x483028,0x382840];
  cols.forEach((col,i)=>{
    const b = box(0.28+Math.random()*.12,.08+Math.random()*.04,.38+Math.random()*.08, stoneM(col,.9));
    b.position.set(Math.random()*.04-.02,i*.1+.04,Math.random()*.04-.02);
    b.rotation.y=Math.random()*.3-.15; g.add(b);
  });
  return g;
}

export function makePyramid(scene, x, z){
  const g = grp(scene); g.position.set(x,0,z);
  [[3,.5],[2.1,.4],[1.3,.4],[.6,.5]].forEach(([s,h],i)=>{
    const step = box(s,h,s,M.terracotta);
    step.position.y=i*h+(h/2)+i*.02; g.add(step);
  });
  for(let s=0;s<6;s++){
    const st = box(.3,.08,.12,stoneM(0x904030,.9));
    st.position.set(0,s*.08+.04,-1.5+s*.2); g.add(st);
  }
  return g;
}

export function makeCorn(scene, x, z){
  const g = grp(scene); g.position.set(x,0,z);
  const stalkMat = M.green;
  const stalk = cyl(.06,.08,2.6,8,stalkMat); stalk.position.y=1.3; g.add(stalk);
  [.7,1.1,1.5,1.9,2.3].forEach(h=>{ const knot=cyl(.07,.07,.04,8,stalkMat); knot.position.y=h; g.add(knot); });
  const earMat = stoneM(0xd4a030,.8);
  const ear = cyl(.14,.16,.55,10,earMat); ear.position.set(.18,1.35,0); ear.rotation.z=.5; g.add(ear);
  const silkMat = new THREE.MeshStandardMaterial({color:0xf0d860,side:THREE.DoubleSide,roughness:.9});
  for(let i=0;i<5;i++){
    const silk = new THREE.Mesh(new THREE.PlaneGeometry(.015,.25), silkMat);
    silk.position.set(.42,1.55+i*.02,i*.02); silk.rotation.z=.8; silk.rotation.y=i*.4; g.add(silk);
  }
  const leafMat = new THREE.MeshStandardMaterial({color:0x2a7a2a,side:THREE.DoubleSide,roughness:.8});
  const leafTips=[0x3a9a3a,0x2a8a2a,0x4aaa4a,0x358a2a,0x3a9a3a,0x2a7a2a];
  [-.2,.3,.65,1.05,1.45,1.85,2.25].forEach((hy,i)=>{
    const leafW=.15+.02*i; const leafL=.6+.15*(i%3);
    const leaf = new THREE.Mesh(new THREE.PlaneGeometry(leafW,leafL), new THREE.MeshStandardMaterial({color:leafTips[i%leafTips.length],side:THREE.DoubleSide,roughness:.8}));
    leaf.position.set(.1,hy+.4,0); leaf.rotation.z=i%2===0?.65:-.65; leaf.rotation.y=i*.7;
    leaf.geometry.translate(0,-leafL*.3,0); g.add(leaf);
  });
  return g;
}

export function makeTotem(scene, x, z){
  const g = grp(scene); g.position.set(x,0,z);
  const stoneMat=stoneM(0x8a6040,.9), darkStone=stoneM(0x5a4030,.9), incisionMat=stoneM(0x3a2010,.95), eyeMat=stoneM(0x1a1010);
  const monolith = box(.38,.38,3.2,stoneMat); monolith.position.y=1.6; g.add(monolith);
  const topBlock = box(.42,.1,.42,stoneMat); topBlock.position.y=3.25; g.add(topBlock);
  for(let i=0;i<6;i++){ const line=box(.32,.015,.42,incisionMat); line.position.set(0,.6+i*.45,0); g.add(line); }
  [[-.1,.2],[.1,.2]].forEach(([ex,ey])=>{
    const eyeRect=box(.08,.06,.04,stoneM(0xd4c8a0)); eyeRect.position.set(ex,ey,.2); g.add(eyeRect);
    const pupil=box(.04,.04,.02,eyeMat); pupil.position.set(ex,ey,.22); g.add(pupil);
  });
  const brow=box(.35,.04,.04,eyeMat); brow.position.set(0,.28,.2); g.add(brow);
  const nose=cone(.06,.14,3,stoneMat); nose.position.set(0,.1,.22); nose.rotation.x=-.25; g.add(nose);
  const mouth=box(.14,.06,.04,stoneM(0x4a2010)); mouth.position.set(0,-.12,.2); g.add(mouth);
  for(let i=0;i<3;i++){ const tooth=box(.03,.03,.02,stoneM(0xd4c8a0)); tooth.position.set(-.06+i*.06,-.1,.22); g.add(tooth); }
  [[-.2,1.2],[.2,1.2],[-.2,2.0],[.2,2.0]].forEach(([lx,ly])=>{ const zig=box(.04,.12,.04,incisionMat); zig.position.set(lx,ly,0); zig.rotation.z=.4; g.add(zig); });
  const featherColors=[0x2a7a2a,0x3a5aaa,0xb08820,0x8a2020,0x2a6a3a];
  featherColors.forEach((fc,i)=>{
    const feather = new THREE.Mesh(new THREE.PlaneGeometry(.08,.45), new THREE.MeshStandardMaterial({color:fc,side:THREE.DoubleSide,roughness:.7}));
    feather.position.set((i-2)*.1,3.55,0); feather.rotation.z=(i-2)*.15; g.add(feather);
  });
  const baseBlock=box(.5,.15,.5,darkStone); baseBlock.position.y=.075; g.add(baseBlock);
  return g;
}

export function makeCattle(scene, x, z, ry){
  const g = grp(scene); g.position.set(x,0,z); if(ry) g.rotation.y=ry;
  const cowMat=stoneM(0x8a7a5a,.9), darkCow=stoneM(0x6a5a3a,.9), hornMat=stoneM(0xd4c8a0,.6);
  const body = new THREE.Mesh(new THREE.CylinderGeometry(.35,.38,.9,10), cowMat); body.rotation.z=Math.PI/2; body.position.y=.85; g.add(body);
  const rump = sph(.34,cowMat); rump.position.set(.35,.92,.0); g.add(rump);
  const chest = sph(.28,cowMat); chest.position.set(-.35,.85,.0); g.add(chest);
  const headGroup = new THREE.Group(); headGroup.position.set(-.72,.95,0);
  const head = new THREE.Mesh(new THREE.BoxGeometry(.32,.32,.28), stoneM(0x7a6a4a,.9)); headGroup.add(head);
  const snout = new THREE.Mesh(new THREE.BoxGeometry(.12,.1,.18), darkCow); snout.position.set(-.18,-.06,0); headGroup.add(snout);
  [[0,-.02,.15],[0,-.02,-.15]].forEach(([ey,ez,ez2])=>{
    const eye = new THREE.Mesh(new THREE.SphereGeometry(.025,6,6), new THREE.MeshStandardMaterial({color:0x111111,roughness:.2}));
    eye.position.set(.05,.06,ez2); headGroup.add(eye);
  });
  [[.05,.1,.18],[.05,.1,-.18]].forEach(([ex,ey,ez])=>{
    const ear = new THREE.Mesh(new THREE.ConeGeometry(.06,.12,4), cowMat);
    ear.position.set(ex,ey,ez); ear.rotation.z=-Math.PI/2.5; ear.rotation.x=ez>0?.4:-.4; headGroup.add(ear);
  });
  const hornCurve = new THREE.CatmullRomCurve3([new THREE.Vector3(0,0,0),new THREE.Vector3(-.15,.12,.1),new THREE.Vector3(-.25,.22,.18)]);
  const h1 = new THREE.Mesh(new THREE.TubeGeometry(hornCurve,8,.025,6,false), hornMat); h1.position.set(.05,.18,.14); headGroup.add(h1);
  const hornCurve2 = new THREE.CatmullRomCurve3([new THREE.Vector3(0,0,0),new THREE.Vector3(-.15,.12,-.1),new THREE.Vector3(-.25,.22,-.18)]);
  const h2 = new THREE.Mesh(new THREE.TubeGeometry(hornCurve2,8,.025,6,false), hornMat); h2.position.set(.05,.18,-.14); headGroup.add(h2);
  g.add(headGroup);
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(.14,.18,.35,8), cowMat); neck.position.set(-.48,.95,0); neck.rotation.z=Math.PI/3; g.add(neck);
  [-.2,.2].forEach(lx=>[-.22,.22].forEach(lz=>{
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(.055,.045,.55,8), darkCow); leg.position.set(lx,.32,lz); g.add(leg);
    const hoof = new THREE.Mesh(new THREE.CylinderGeometry(.05,.06,.08,8), stoneM(0x2a2010,.9)); hoof.position.set(lx,.04,lz); g.add(hoof);
  }));
  const tailCurve = new THREE.CatmullRomCurve3([new THREE.Vector3(.5,.9,.0),new THREE.Vector3(.7,.7,.0),new THREE.Vector3(.75,.45,.05)]);
  g.add(new THREE.Mesh(new THREE.TubeGeometry(tailCurve,10,.02,6,false), cowMat));
  const udder = sph(.1,stoneM(0xe8d8c0,.7)); udder.position.set(.15,.55,.0); udder.scale.set(.8,.5,1); g.add(udder);
  return g;
}

export function makeCross(scene, x, z){
  const g = grp(scene); g.position.set(x,0,z);
  const base1=box(.9,.15,.9,M.dkstone); base1.position.y=.075; g.add(base1);
  const base2=box(.65,.2,.65,M.dkstone); base2.position.y=.2; g.add(base2);
  const base3=box(.45,.15,.45,M.dkstone); base3.position.y=.375; g.add(base3);
  const vert=box(.22,3.4,.22,M.darkWood); vert.position.y=1.9; g.add(vert);
  [[.95],[1.7],[2.5]].forEach(([hy])=>{ const knot=box(.28,.08,.28,M.darkWood); knot.position.y=hy; g.add(knot); });
  const horiz=box(1.4,.22,.22,M.darkWood); horiz.position.y=2.45; g.add(horiz);
  [[-.72,2.45],[.72,2.45],[0,3.7]].forEach(([hx,hy])=>{ const finial=sph(.08,stoneM(0x4a3a28,.8)); finial.position.set(hx,hy,0); g.add(finial); });
  const inri=box(.35,.12,.04,stoneM(0xd4c8a0)); inri.position.set(0,3.25,0.13); g.add(inri);
  const christMat = new THREE.MeshStandardMaterial({color:0x8a7030,side:THREE.DoubleSide,roughness:.6,metalness:.4});
  const christBody = new THREE.Mesh(new THREE.PlaneGeometry(.12,.55), christMat); christBody.position.set(0,2.2,.14); g.add(christBody);
  const christHead = new THREE.Mesh(new THREE.CircleGeometry(.04,8), christMat); christHead.position.set(0,2.58,.14); g.add(christHead);
  const christArms = new THREE.Mesh(new THREE.PlaneGeometry(.45,.06), christMat); christArms.position.set(0,2.45,.14); g.add(christArms);
  return g;
}

export function makeBalance(scene, x, z){
  const g = grp(scene); g.position.set(x,0,z);
  const bronze=stoneM(0x8a7030,.6), darkBronze=stoneM(0x5a4a28,.6);
  const base1 = new THREE.Mesh(new THREE.CylinderGeometry(.35,.4,.2,12), M.dkstone); base1.position.y=.1; g.add(base1);
  const base2 = new THREE.Mesh(new THREE.CylinderGeometry(.28,.32,.15,10), M.stone); base2.position.y=.28; g.add(base2);
  const pillar = cyl(.08,.1,1.5,10,bronze); pillar.position.y=.95; g.add(pillar);
  const ring1 = cyl(.1,.1,.04,12,bronze); ring1.position.y=1.55; g.add(ring1);
  const ring2 = cyl(.09,.09,.035,12,bronze); ring2.position.y=.55; g.add(ring2);
  const fulcrum = sph(.07,bronze); fulcrum.position.y=1.65; g.add(fulcrum);
  const beam = box(2.6,.09,.09,M.darkWood); beam.position.y=1.65; beam.rotation.z=-.25; g.add(beam);
  const needle = box(.03,.2,.03,darkBronze); needle.position.set(0,1.72,0); needle.rotation.z=.1; g.add(needle);
  [-.95,.95].forEach(bx=>{
    for(let e=0;e<3;e++){
      const link = new THREE.Mesh(new THREE.TorusGeometry(.03,.008,6,10), bronze);
      link.position.set(bx,1.5-e*.07,0); link.rotation.y=(e%2)*Math.PI/2; g.add(link);
    }
    const plate = cyl(.28,.28,.05,14,bronze); plate.position.set(bx*1.06,1.2+bx*.22,0); g.add(plate);
    const plateRim = new THREE.Mesh(new THREE.TorusGeometry(.28,.012,8,20), darkBronze);
    plateRim.position.set(bx*1.06,1.25+bx*.22,0); plateRim.rotation.x=Math.PI/2; g.add(plateRim);
  });
  const peopleMat=stoneM(0x8a3020,.9);
  [[0,0,0],[.12,.08,.1],[-.1,.06,-.08],[.05,.12,.15]].forEach(([px,py,pz])=>{
    const body=cyl(.04,.05,.12,6,peopleMat); body.position.set(-.95+px,1.32+py,pz); g.add(body);
    const head=sph(.035,peopleMat); head.position.set(-.95+px,1.48+py,pz); g.add(head);
    if(px===0){
      const armL=box(.015,.06,.015,peopleMat); armL.position.set(-.95-.06,1.42,pz); armL.rotation.z=.8; g.add(armL);
      const armR=box(.015,.06,.015,peopleMat); armR.position.set(-.95+.06,1.42,pz); armR.rotation.z=-.8; g.add(armR);
    }
  });
  const trunk=cyl(.04,.06,.35,8,M.darkWood); trunk.position.set(.95,1.45,0); g.add(trunk);
  const branchL=cyl(.015,.02,.2,6,M.darkWood); branchL.position.set(.88,1.55,0); branchL.rotation.z=.6; g.add(branchL);
  const branchR=cyl(.015,.02,.18,6,M.darkWood); branchR.position.set(1.02,1.52,0); branchR.rotation.z=-.6; g.add(branchR);
  g.add(sph(.12,stoneM(0x2a7a2a,.9))); g.children[g.children.length-1].position.set(.88,1.7,0);
  g.add(sph(.1,stoneM(0x358a2a,.9))); g.children[g.children.length-1].position.set(1.02,1.65,.08);
  g.add(sph(.08,stoneM(0x3a9a3a,.9))); g.children[g.children.length-1].position.set(.95,1.75,-.05);
  return g;
}

export function makeBrokenColumn(){
  const g = new THREE.Group();
  const baseBot=cyl(.28,.32,.12,12,M.stone); baseBot.position.y=.06; g.add(baseBot);
  const baseMid=cyl(.24,.28,.18,10,M.stone); baseMid.position.y=.2; g.add(baseMid);
  const baseTop=cyl(.26,.24,.1,12,M.stone); baseTop.position.y=.34; g.add(baseTop);
  const shaft=cyl(.15,.17,.7,10,M.stone); shaft.position.set(.08,.72,.05); shaft.rotation.z=.2; shaft.rotation.x=.08; g.add(shaft);
  const topPiece=cyl(.13,.14,.4,10,M.stone); topPiece.position.set(-.05,1.15,-.08); topPiece.rotation.z=-.35; g.add(topPiece);
  const capLeft=box(.18,.12,.18,M.stone); capLeft.position.set(.15,1.35,.05); capLeft.rotation.z=.3; g.add(capLeft);
  const capRight=box(.12,.08,.12,M.stone); capRight.position.set(-.12,1.25,-.1); capRight.rotation.z=-.25; g.add(capRight);
  const fallen=cyl(.13,.15,.5,10,M.stone); fallen.position.set(.45,.25,.55); fallen.rotation.z=1.2; fallen.rotation.y=.5; g.add(fallen);
  const fallenChip=box(.1,.08,.12,M.stone); fallenChip.position.set(.3,.06,.4); fallenChip.rotation.y=.8; g.add(fallenChip);
  const crack1=box(.025,.45,.015,stoneM(0x0a0a08,.98)); crack1.position.set(-.12,.65,.16); crack1.rotation.z=.15; g.add(crack1);
  const crack2=box(.02,.3,.015,stoneM(0x0a0a08,.98)); crack2.position.set(.18,.55,-.14); crack2.rotation.z=-.1; g.add(crack2);
  const moss1=sph(.08,stoneM(0x2a5a2a,.9)); moss1.position.set(-.2,.1,.18); moss1.scale.y=.5; g.add(moss1);
  const moss2=sph(.06,stoneM(0x1a4a1a,.9)); moss2.position.set(.35,.08,-.15); moss2.scale.y=.5; g.add(moss2);
  return g;
}

export function makeSapling(){
  const g = new THREE.Group();
  [[-.35,.04,.15,.09],[.28,.03,-.22,.08],[-.16,.02,.35,.1],[.4,.05,.08,.07],[-.07,.03,-.28,.08],[.22,.04,.25,.06]].forEach(([px,py,pz,r])=>{
    const rock=sph(r,stoneM(0x4a4a40,.95)); rock.position.set(px,py,pz); rock.scale.y=.5+.3*Math.random(); g.add(rock);
  });
  const stalk=cyl(.035,.045,.7,10,M.green); stalk.position.y=.38; stalk.rotation.z=.05; g.add(stalk);
  const stalk2=cyl(.028,.038,.5,10,M.green); stalk2.position.set(.05,.8,.03); stalk2.rotation.z=-.1; g.add(stalk2);
  const stalk3=cyl(.022,.028,.35,8,M.green); stalk3.position.set(.08,1.1,.04); stalk3.rotation.z=.05; g.add(stalk3);
  const branch1=cyl(.015,.02,.28,8,M.green); branch1.position.set(.08,.65,.08); branch1.rotation.z=.5; branch1.rotation.y=.3; g.add(branch1);
  const branch2=cyl(.012,.018,.22,8,M.green); branch2.position.set(-.06,.78,-.06); branch2.rotation.z=-.6; branch2.rotation.y=-.4; g.add(branch2);
  const branch3=cyl(.01,.014,.18,6,M.green); branch3.position.set(.1,.95,.04); branch3.rotation.z=.4; branch3.rotation.y=.8; g.add(branch3);
  const leafColors=[0x2a7a2a,0x358a2a,0x3a9a3a,0x2a6a2a,0x3a8a3a,0x4aaa4a,0x2a8a2a,0x3a9a3a];
  [[.12,.68,.1,0],[.1,.85,-.08,1],[-.1,.58,-.07,2],[.07,1.05,.05,3],[-.08,.88,.1,4],[.14,.52,-.05,5],[-.04,1.15,.06,6],[.1,.92,-.1,7]].forEach(([lx,ly,lz,ci])=>{
    const s=.12+.04*(ci%3);
    const leafMat=new THREE.MeshStandardMaterial({color:leafColors[ci],side:THREE.DoubleSide,roughness:.8,transparent:true,opacity:.9});
    const leaf=new THREE.Mesh(new THREE.SphereGeometry(s,8,8), leafMat); leaf.position.set(lx,ly,lz); leaf.scale.set(1.4,.45,1.1); g.add(leaf);
  });
  const bud=sph(.04,new THREE.MeshStandardMaterial({color:0x6ade6a,side:THREE.DoubleSide,roughness:.7}));
  bud.position.set(.09,1.28,.05); bud.scale.set(1,.6,1); g.add(bud);
  const root1=cyl(.012,.018,.28,8,stoneM(0x3a3020,.9)); root1.position.set(-.07,.05,.1); root1.rotation.z=.8; root1.rotation.x=.3; g.add(root1);
  const root2=cyl(.01,.015,.24,8,stoneM(0x3a3020,.9)); root2.position.set(.1,.04,-.08); root2.rotation.z=-.7; root2.rotation.y=.5; g.add(root2);
  const root3=cyl(.008,.012,.2,6,stoneM(0x3a3020,.9)); root3.position.set(.02,.03,.15); root3.rotation.z=.5; root3.rotation.x=.6; g.add(root3);
  return g;
}

export function makePlagueMask(){
  const g = new THREE.Group(); g.scale.set(2.2,2.2,2.2);
  const darkLeather=stoneM(0x1a1410,.85), beakMat=stoneM(0x2a2010,.85);
  const head = new THREE.Mesh(new THREE.SphereGeometry(.16,12,12), darkLeather); head.position.y=.14; head.scale.set(.95,1.15,.85); g.add(head);
  const beakCurve = new THREE.CatmullRomCurve3([new THREE.Vector3(0,.12,.14),new THREE.Vector3(0,.1,.28),new THREE.Vector3(0,.04,.44),new THREE.Vector3(0,-.02,.56)]);
  g.add(new THREE.Mesh(new THREE.TubeGeometry(beakCurve,14,.025,8,false), beakMat));
  const beakTip=cone(.035,.08,10,beakMat); beakTip.position.set(0,-.02,.58); beakTip.rotation.x=Math.PI; g.add(beakTip);
  [[-.075,.22,.12],[.075,.22,.12]].forEach(([ex,ey,ez])=>{
    const eyeRim = new THREE.Mesh(new THREE.TorusGeometry(.05,.012,8,16), stoneM(0x3a3020)); eyeRim.position.set(ex,ey,ez); eyeRim.rotation.x=Math.PI/2; g.add(eyeRim);
    const eyeGlass = new THREE.Mesh(new THREE.SphereGeometry(.038,8,8), new THREE.MeshStandardMaterial({color:0x0a0a0a,roughness:.1,metalness:.4})); eyeGlass.position.set(ex,ey,ez+.02); g.add(eyeGlass);
    const eyeReflect = new THREE.Mesh(new THREE.SphereGeometry(.015,6,6), new THREE.MeshStandardMaterial({color:0xffffff,roughness:0,metalness:.8})); eyeReflect.position.set(ex+.01,ey+.01,ez+.04); g.add(eyeReflect);
  });
  const strapL=box(.022,.022,.28,stoneM(0x2a2010)); strapL.position.set(-.2,.16,.08); strapL.rotation.y=.5; g.add(strapL);
  const strapR=box(.022,.022,.28,stoneM(0x2a2010)); strapR.position.set(.2,.16,.08); strapR.rotation.y=-.5; g.add(strapR);
  const hatBrim = new THREE.Mesh(new THREE.TorusGeometry(.32,.035,10,22), stoneM(0x0a0a0a)); hatBrim.position.y=.44; hatBrim.rotation.x=Math.PI/2; g.add(hatBrim);
  const hatBrim2=cyl(.34,.34,.04,20,stoneM(0x0a0a0a)); hatBrim2.position.y=.44; g.add(hatBrim2);
  const hatCrown=cyl(.14,.18,.32,14,stoneM(0x0a0a0a)); hatCrown.position.y=.64; g.add(hatCrown);
  const hatTop=cyl(.1,.14,.06,14,stoneM(0x0a0a0a)); hatTop.position.y=.82; g.add(hatTop);
  const hatBand=cyl(.145,.185,.02,14,stoneM(0x3a3020)); hatBand.position.y=.52; g.add(hatBand);
  return g;
}

export function makeMerchantScales(){
  const g = new THREE.Group(); g.scale.set(1.7,1.7,1.7);
  const base=cyl(.18,.22,.08,12,M.gold); base.position.y=.04; g.add(base);
  const base2=cyl(.14,.16,.06,10,M.gold); base2.position.y=.1; g.add(base2);
  const pillar=cyl(.035,.042,.5,10,M.gold); pillar.position.y=.32; g.add(pillar);
  const pillarRing=cyl(.045,.045,.015,10,M.gold); pillarRing.position.y=.48; g.add(pillarRing);
  const pillarRing2=cyl(.04,.04,.01,10,M.gold); pillarRing2.position.y=.15; g.add(pillarRing2);
  const fulcrum=sph(.035,M.gold); fulcrum.position.y=.58; g.add(fulcrum);
  const beam=box(.8,.025,.025,M.gold); beam.position.y=.58; g.add(beam);
  for(let i=-4;i<=4;i++){ const tick=box(.01,.015,.01,M.gold); tick.position.set(i*.08,.56,0); g.add(tick); }
  [-.32,.32].forEach(bx=>{
    for(let c=0;c<4;c++){ const link=cyl(.006,.006,.04,6,M.gold); link.position.set(bx,.52-c*.04,0); link.rotation.x=(c%2)*Math.PI/2; g.add(link); }
    const plate=cyl(.13,.13,.015,12,M.gold); plate.position.set(bx,.35,0); g.add(plate);
    const plateRim = new THREE.Mesh(new THREE.TorusGeometry(.13,.008,8,18), new THREE.MeshStandardMaterial({color:0xc9a227,metalness:.6,roughness:.4}));
    plateRim.position.set(bx,.36,0); plateRim.rotation.x=Math.PI/2; g.add(plateRim);
  });
  [[0,0,.45],[-.04,.03,.44],[.03,-.02,.44],[0,.06,.43],[-.02,-.04,.43],[.04,.02,.42]].forEach(([mx,mz,my],i)=>{
    const coin = new THREE.Mesh(new THREE.CylinderGeometry(.028,.028,.012,10), new THREE.MeshStandardMaterial({color:0xffd700,metalness:.7,roughness:.3}));
    coin.position.set(-.32+mx,my+.36+.012*i,mz); coin.rotation.x=Math.PI/2+.1*(Math.random()-.5); g.add(coin);
  });
  const leaf = new THREE.Mesh(new THREE.PlaneGeometry(.08,.14), new THREE.MeshStandardMaterial({color:0x5cbf82,side:THREE.DoubleSide,roughness:.7}));
  leaf.position.set(.32,.44,0); leaf.rotation.y=.5; leaf.rotation.z=.2; g.add(leaf);
  const leaf2 = new THREE.Mesh(new THREE.PlaneGeometry(.06,.1), new THREE.MeshStandardMaterial({color:0x3a8a3a,side:THREE.DoubleSide,roughness:.7}));
  leaf2.position.set(.3,.42,.04); leaf2.rotation.y=-.3; leaf2.rotation.z=-.1; g.add(leaf2);
  beam.rotation.z=-.08;
  return g;
}

export function makeAdvancedPlow(){
  const g = new THREE.Group(); g.scale.set(1.7,1.7,1.7);
  const wood=M.darkWood, iron=stoneM(0x6a6a6a,.4);
  const beam=box(.9,.07,.1,wood); beam.position.y=.12; g.add(beam);
  const beamCurve=box(.15,.05,.08,wood); beamCurve.position.set(-.45,.14,.0); beamCurve.rotation.z=.25; g.add(beamCurve);
  const wheelRim = new THREE.Mesh(new THREE.TorusGeometry(.12,.02,8,16), stoneM(0x5a3a20,.9)); wheelRim.position.set(-.32,.12,0); wheelRim.rotation.y=Math.PI/2; g.add(wheelRim);
  const hub=cyl(.02,.025,.08,8,iron); hub.position.set(-.32,.12,0); hub.rotation.x=Math.PI/2; g.add(hub);
  for(let i=0;i<6;i++){ const spoke=box(.01,.01,.22,stoneM(0x4a2a10,.9)); spoke.position.set(-.32,.12,0); spoke.rotation.x=Math.PI/2; spoke.rotation.z=i*Math.PI/3; g.add(spoke); }
  const blade=box(.14,.2,.04,iron); blade.position.set(.42,.08,0); blade.rotation.z=.35; g.add(blade);
  const bladeEdge=box(.16,.02,.02,stoneM(0x8a8a8a,.3)); bladeEdge.position.set(.44,.18,0); bladeEdge.rotation.z=.35; g.add(bladeEdge);
  const coulter=box(.02,.18,.02,iron); coulter.position.set(.3,.12,0); coulter.rotation.z=.15; g.add(coulter);
  const handle1=box(.05,.05,.35,wood); handle1.position.set(-.55,.28,.06); handle1.rotation.x=.5; handle1.rotation.z=.1; g.add(handle1);
  const handle2=box(.05,.05,.35,wood); handle2.position.set(-.55,.28,-.06); handle2.rotation.x=-.5; handle2.rotation.z=.1; g.add(handle2);
  const crossbar=box(.2,.04,.18,wood); crossbar.position.set(-.5,.22,0); g.add(crossbar);
  return g;
}

export function makeShipModel(){
  const g = new THREE.Group(); g.scale.set(1.8,1.8,1.8);
  const wood=M.darkWood, deckWood=M.wood;
  const hull=box(.55,.16,1.1,wood); hull.position.y=.08; g.add(hull);
  const hullBot=box(.38,.08,.9,wood); hullBot.position.y=-.02; g.add(hullBot);
  const prow=box(.25,.1,.35,wood); prow.position.set(0,.12,-.7); prow.rotation.x=.45; g.add(prow);
  const stern=box(.42,.18,.18,wood); stern.position.set(0,.18,.6); g.add(stern);
  const sternTop=box(.35,.08,.12,wood); sternTop.position.set(0,.3,.65); g.add(sternTop);
  const deck=box(.5,.03,.95,deckWood); deck.position.y=.18; g.add(deck);
  for(let i=-3;i<=3;i++){
    const rail=box(.48,.04,.02,wood); rail.position.set(0,.22,i*.18); g.add(rail);
    const postL=box(.02,.08,.02,wood); postL.position.set(-.23,.18,i*.18); g.add(postL);
    const postR=box(.02,.08,.02,wood); postR.position.set(.23,.18,i*.18); g.add(postR);
  }
  const steps=box(.12,.02,.08,wood); steps.position.set(.2,.12,.5); g.add(steps);
  const mast=cyl(.025,.03,.85,8,wood); mast.position.set(0,.55,-.1); g.add(mast);
  const mast2=cyl(.018,.022,.65,8,wood); mast2.position.set(0,.42,.15); g.add(mast2);
  const mast3=cyl(.014,.016,.45,8,wood); mast3.position.set(0,.35,.35); g.add(mast3);
  const yard1=box(.42,.018,.018,wood); yard1.position.set(0,.78,-.1); g.add(yard1);
  const yard2=box(.32,.015,.015,wood); yard2.position.set(0,.6,.15); g.add(yard2);
  const sailMat=M.sail;
  const sail1=new THREE.Mesh(new THREE.PlaneGeometry(.32,.38), sailMat); sail1.position.set(0,.55,-.1); sail1.rotation.y=Math.PI/2; g.add(sail1);
  const sail2=new THREE.Mesh(new THREE.PlaneGeometry(.22,.28), sailMat); sail2.position.set(0,.45,.15); sail2.rotation.y=Math.PI/2; g.add(sail2);
  const sail3=new THREE.Mesh(new THREE.PlaneGeometry(.16,.18), sailMat); sail3.position.set(0,.38,.35); sail3.rotation.y=Math.PI/2; g.add(sail3);
  const flag=new THREE.Mesh(new THREE.PlaneGeometry(.12,.08), new THREE.MeshBasicMaterial({color:0xaa2020,side:THREE.DoubleSide}));
  flag.position.set(0,.98,-.1); flag.rotation.y=.4; g.add(flag);
  const anchorShaft=cyl(.012,.012,.14,6,stoneM(0x5a5a5a,.4)); anchorShaft.position.set(.28,.1,-.3); anchorShaft.rotation.z=Math.PI/2; g.add(anchorShaft);
  const anchorRing = new THREE.Mesh(new THREE.TorusGeometry(.022,.006,8,12), stoneM(0x5a5a5a,.4)); anchorRing.position.set(.33,.1,-.3); anchorRing.rotation.y=Math.PI/2; g.add(anchorRing);
  const anchorArm=box(.08,.012,.012,stoneM(0x5a5a5a,.4)); anchorArm.position.set(.28,.04,-.3); g.add(anchorArm);
  return g;
}

export function makeMaizeAltar(){
  const g = new THREE.Group(); g.scale.set(1.5,1.5,1.5);
  const base1=box(.9,.12,.7,M.terracotta); base1.position.y=.06; g.add(base1);
  const base2=box(.7,.1,.55,M.terracotta); base2.position.y=.17; g.add(base2);
  const base3=box(.52,.08,.4,M.terracotta); base3.position.y=.26; g.add(base3);
  const decoMat=stoneM(0x704030);
  for(let i=0;i<5;i++){ const deco=box(.62,.02,.025,decoMat); deco.position.set(0,.31,.18-i*.05); g.add(deco); }
  const basketMat=stoneM(0x8a7030,.8);
  const basket=cyl(.18,.2,.18,14,basketMat); basket.position.y=.38; g.add(basket);
  const basketRim=cyl(.2,.2,.03,14,stoneM(0x6a5020)); basketRim.position.y=.47; g.add(basketRim);
  const cornMat=stoneM(0xd4a030,.8);
  const huskMat=new THREE.MeshStandardMaterial({color:0xc4b030,side:THREE.DoubleSide,roughness:.7});
  [[0,.58,0],[.08,.56,.08],[-.07,.57,-.06],[.06,.55,-.07],[-.05,.56,.07]].forEach(([cx,cy,cz])=>{
    const cob=cyl(.055,.065,.22,10,cornMat); cob.position.set(cx,cy,cz); cob.rotation.z=(Math.random()-.5)*.4; cob.rotation.x=(Math.random()-.5)*.3; g.add(cob);
    const tip=cone(.035,.06,8,new THREE.MeshStandardMaterial({color:0xf0d860,roughness:.8})); tip.position.set(cx,cy+.13,cz); g.add(tip);
    const husk1=new THREE.Mesh(new THREE.PlaneGeometry(.1,.2), huskMat); husk1.position.set(cx-.06,cy-.08,cz); husk1.rotation.z=.6; g.add(husk1);
    const husk2=new THREE.Mesh(new THREE.PlaneGeometry(.09,.18), huskMat); husk2.position.set(cx+.06,cy-.07,cz); husk2.rotation.z=-.6; g.add(husk2);
  });
  [[.22,.35,0,0],[0,.35,.22,1.5],[-.22,.35,0,3],[0,.35,-.22,4.5]].forEach(([lx,ly,lz,rot])=>{
    const leaf=new THREE.Mesh(new THREE.PlaneGeometry(.12,.35), new THREE.MeshStandardMaterial({color:0x2a7a2a,side:THREE.DoubleSide,roughness:.8}));
    leaf.position.set(lx,ly,lz); leaf.rotation.y=rot; leaf.rotation.z=.3; g.add(leaf);
  });
  const squash=sph(.14,stoneM(0x8a8a20,.8)); squash.position.set(-.28,.38,.12); squash.scale.set(1,.75,1.15); g.add(squash);
  const squashStem=cyl(.015,.018,.08,4,stoneM(0x4a6a2a)); squashStem.position.set(-.28,.49,.12); g.add(squashStem);
  const metate=box(.2,.04,.14,stoneM(0x6a5a4a,.9)); metate.position.set(.28,.3,-.1); g.add(metate);
  [[.2,.26,-.14],[.36,.26,-.14],[.2,.26,-.06],[.36,.26,-.06]].forEach(([mx,my,mz])=>{
    const leg=box(.025,.04,.025,stoneM(0x5a4a3a)); leg.position.set(mx,my,mz); g.add(leg);
  });
  const mano=box(.08,.03,.03,stoneM(0x7a6a5a)); mano.position.set(.28,.35,-.1); mano.rotation.z=.3; g.add(mano);
  [[.18,.32,.15],[-.22,.31,-.12],[.22,.33,-.14],[0,.34,.18],[-.15,.32,.2],[.1,.33,-.18]].forEach(([bx,by,bz])=>{
    const bean=sph(.022,stoneM(0x4a3020,.8)); bean.position.set(bx,by,bz); g.add(bean);
  });
  return g;
}

export function makeBrokenIdol(){
  const g = new THREE.Group(); g.scale.set(1.4,1.4,1.4);
  const terracotta=stoneM(0x8a4020,.9);
  const base=cyl(.2,.22,.08,12,terracotta); base.position.y=.04; g.add(base);
  const lower=cyl(.14,.18,.35,12,terracotta); lower.position.y=.22; g.add(lower);
  const decoMat=stoneM(0x6a3010);
  const decoLower=box(.12,.02,.02,decoMat); decoLower.position.set(0,.16,.14); g.add(decoLower);
  const decoLower2=box(.02,.02,.12,decoMat); decoLower2.position.set(.14,.24,0); g.add(decoLower2);
  const decoLower3=box(.1,.015,.015,stoneM(0x8a6030)); decoLower3.position.set(0,.3,.12); g.add(decoLower3);
  const upper=cyl(.13,.15,.32,12,terracotta); upper.position.set(.38,.18,.24); upper.rotation.z=1.2; upper.rotation.x=.35; g.add(upper);
  const head=sph(.12,terracotta); head.position.set(.38,.4,.24); g.add(head);
  [[-.035,.04,.09],[.035,.04,.09]].forEach(([ex,ey,ez])=>{
    const eyeWhite=new THREE.Mesh(new THREE.SphereGeometry(.025,6,6), stoneM(0xe8dcc0)); eyeWhite.position.set(.38+ex,.4+ey,.24+ez); g.add(eyeWhite);
    const eyePupil=new THREE.Mesh(new THREE.SphereGeometry(.015,6,6), stoneM(0x1a1010)); eyePupil.position.set(.38+ex,.4+ey,.24+ez+.01); g.add(eyePupil);
  });
  const mouth=box(.05,.012,.015,stoneM(0x1a1010)); mouth.position.set(.38,.32,.3); g.add(mouth);
  const crown=box(.08,.02,.1,stoneM(0xb08820)); crown.position.set(.38,.52,.24); g.add(crown);
  const crossBase=box(.06,.06,.06,M.darkWood); crossBase.position.set(0,.4,0); g.add(crossBase);
  const crossV=box(.05,.65,.05,M.darkWood); crossV.position.set(0,.72,0); g.add(crossV);
  const crossH=box(.4,.06,.05,M.darkWood); crossH.position.set(0,.8,0); g.add(crossH);
  const inriPlaque=box(.25,.08,.015,stoneM(0xd4c8a0)); inriPlaque.position.set(0,.98,0); g.add(inriPlaque);
  const crack1=box(.02,.28,.02,stoneM(0x1a0a05)); crack1.position.set(.03,.28,.14); crack1.rotation.z=.05; g.add(crack1);
  const crack2=box(.02,.18,.02,stoneM(0x1a0a05)); crack2.position.set(.32,.2,.28); crack2.rotation.z=1.2; g.add(crack2);
  const crack3=box(.015,.1,.015,stoneM(0x1a0a05)); crack3.position.set(-.08,.15,.1); crack3.rotation.z=-.2; g.add(crack3);
  return g;
}

export function makeMirror(){
  const g = new THREE.Group();
  const goldFrame=stoneM(0x8a7030,.7);
  const mirrorMat=new THREE.MeshStandardMaterial({color:0xb8c0c8,metalness:.9,roughness:.1});
  const base=box(.15,.04,.15,stoneM(0x3a3020)); base.position.y=.02; g.add(base);
  const baseStem=cyl(.03,.04,.25,8,goldFrame); baseStem.position.y=.14; g.add(baseStem);
  const frame=cyl(.32,.32,.06,20,goldFrame); frame.position.y=.42; frame.rotation.x=Math.PI/2; g.add(frame);
  const frameOuter=cyl(.36,.36,.04,20,goldFrame); frameOuter.position.y=.42; frameOuter.rotation.x=Math.PI/2; g.add(frameOuter);
  const frameInner=cyl(.26,.26,.065,20,goldFrame); frameInner.position.y=.42; frameInner.rotation.x=Math.PI/2; g.add(frameInner);
  const bezel = new THREE.Mesh(new THREE.TorusGeometry(.28,.015,10,24), goldFrame); bezel.position.y=.42; bezel.rotation.x=Math.PI/2; g.add(bezel);
  const surf=cyl(.255,.255,.03,20,mirrorMat); surf.position.y=.42; surf.rotation.x=Math.PI/2; g.add(surf);
  for(let i=0;i<12;i++){
    const a=i*Math.PI/6;
    const gem=sph(.015,stoneM(0x5a4030)); gem.position.set(Math.cos(a)*.32,.46,Math.sin(a)*.32); g.add(gem);
  }
  const crown = new THREE.Mesh(new THREE.TorusGeometry(.08,.012,8,12,Math.PI), goldFrame); crown.position.set(0,.72,0); g.add(crown);
  const crack1=box(.008,.48,.008,stoneM(0x1a1a1a)); crack1.position.set(.02,.42,.01); crack1.rotation.z=.3; g.add(crack1);
  const crack2=box(.006,.3,.006,stoneM(0x1a1a1a)); crack2.position.set(-.06,.38,-.01); crack2.rotation.z=-.5; g.add(crack2);
  const crack3=box(.005,.18,.005,stoneM(0x1a1a1a)); crack3.position.set(.08,.32,.02); crack3.rotation.z=.8; g.add(crack3);
  const crack4=box(.004,.12,.004,stoneM(0x1a1a1a)); crack4.position.set(-.02,.52,.01); crack4.rotation.z=-.2; g.add(crack4);
  const chip=cyl(.035,.035,.012,8,mirrorMat); chip.position.set(.35,.01,.12); chip.rotation.x=Math.PI/2; chip.rotation.z=.5; g.add(chip);
  const chip2=box(.03,.02,.006,stoneM(0xc0c8d0,.6)); chip2.position.set(.4,.01,.06); chip2.rotation.x=Math.PI/2; chip2.rotation.z=.3; g.add(chip2);
  const chip3=box(.015,.02,.005,stoneM(0xc0c8d0,.6)); chip3.position.set(.32,.008,.18); chip3.rotation.x=Math.PI/2; chip3.rotation.z=.8; g.add(chip3);
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(.5,.5), new THREE.MeshBasicMaterial({color:0x000000,transparent:true,opacity:.2}));
  shadow.position.set(0,.005,0); shadow.rotation.x=-Math.PI/2; g.add(shadow);
  return g;
}
