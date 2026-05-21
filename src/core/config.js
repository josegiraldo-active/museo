// Constantes globales del museo
export const ROOM_DIMS = { H: 5, W: 18, DW: 6, DH: 3.6, T: 0.35 };
export const SPEED = 6;
export const RAY_INTERVAL = 100; // ms

export const ROOMS_INFO = {
  R1:{name:'Sala I · El Medioevo',sub:'Capítulo 7',title:'El Medioevo y el Descanso del Saqueo',fog:0x071a0c,audIdx:0,acc:'#5cbf82'},
  C1:{name:'Corredor · Sala I → II',sub:'',title:'',fog:0x0a1208,audIdx:0,acc:'#5cbf82'},
  R2:{name:'Sala II · Los Renacimientos',sub:'Capítulo 8',title:'La Época de los Renacimientos',fog:0x120c02,audIdx:1,acc:'#c9a227'},
  C2:{name:'Corredor · Sala II → III',sub:'',title:'',fog:0x0a0801,audIdx:1,acc:'#c9a227'},
  R3:{name:'Sala III · La Conquista',sub:'Capítulo 9',title:'La Conquista como Equivocación Ambiental',fog:0x150202,audIdx:2,acc:'#d43a00'},
};

export function getZone(z){
  if(z>-9) return 'R1';
  if(z>-19) return 'C1';
  if(z>-37) return 'R2';
  if(z>-47) return 'C2';
  return 'R3';
}
