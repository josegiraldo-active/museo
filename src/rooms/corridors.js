import { ROOM_DIMS } from '../core/config.js';
import { box, add } from '../utils/geometry.js';

export function buildCorridor(scene, zc, material){
  const { H, T } = ROOM_DIMS;
  const W=6, D=10.8;
  const floor = box(W,.2,D,material); floor.position.set(0,-.1,zc); add(scene, floor);
  const ceil = box(W,.2,D,material); ceil.position.set(0,H+.1,zc); add(scene, ceil);
  [[-3.15,0],[3.15,0]].forEach(([x])=>{
    const w = box(T,H,D,material); w.position.set(x,H/2,zc); add(scene, w);
  });
}

export function buildRoom(scene, zc, wallMat, floorMat, doorS, doorN, splitFloor, splitWall){
  const { H, W, DW, DH, T } = ROOM_DIMS;

  // Floor
  if(splitFloor){
    const fl = box(9,.2,W,splitFloor.left); fl.position.set(-4.5,-.1,zc); add(scene, fl);
    const fr = box(9,.2,W,splitFloor.right); fr.position.set(4.5,-.1,zc); add(scene, fr);
  } else {
    const fl = box(W,.2,W,floorMat); fl.position.set(0,-.1,zc); add(scene, fl);
  }

  // Ceiling
  const ceil = box(W,.2,W,scene.userData.ceilMat); ceil.position.set(0,H+.1,zc); add(scene, ceil);

  // Side walls (east/west)
  if(splitWall){
    const wl = box(T,H,W,splitWall.left); wl.position.set(-9.15,H/2,zc); add(scene, wl);
    const wr = box(T,H,W,splitWall.right); wr.position.set(9.15,H/2,zc); add(scene, wr);
  } else {
    [[-9.15,wallMat],[9.15,wallMat]].forEach(([x,m])=>{
      const w = box(T,H,W,m); w.position.set(x,H/2,zc); add(scene, w);
    });
  }

  // South wall (zc + half-room depth)
  if(!doorS){
    const w = box(W+T,H,T,wallMat); w.position.set(0,H/2,zc+9.15); add(scene, w);
  } else {
    // Two segments flanking the door opening, correctly centered
    const segW = (W - DW) / 2;            // width of each wall segment beside door
    const lx = -(W + DW) / 4;             // left segment center x
    const rx =  (W + DW) / 4;             // right segment center x
    [[lx,H/2],[rx,H/2]].forEach(([x,y])=>{
      const seg = box(segW,H,T,wallMat); seg.position.set(x,y,zc+9.15); add(scene, seg);
    });
    const arch = box(DW,H-DH,T,wallMat); arch.position.set(0,DH+(H-DH)/2,zc+9.15); add(scene, arch);
  }

  // North wall (zc - half-room depth)
  if(!doorN){
    const w = box(W+T,H,T,wallMat); w.position.set(0,H/2,zc-9.15); add(scene, w);
  } else {
    const segW = (W - DW) / 2;
    const lx = -(W + DW) / 4;
    const rx =  (W + DW) / 4;
    [[lx,H/2],[rx,H/2]].forEach(([x,y])=>{
      const seg = box(segW,H,T,wallMat); seg.position.set(x,y,zc-9.15); add(scene, seg);
    });
    const arch = box(DW,H-DH,T,wallMat); arch.position.set(0,DH+(H-DH)/2,zc-9.15); add(scene, arch);
  }
}
