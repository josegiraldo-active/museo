import * as THREE from 'three';

let scene, camera, dirLight1, dirLight2, hemiLight, torches = [];

export function initScene(){
  scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x071a0c, 0.024);

  camera = new THREE.PerspectiveCamera(70, window.innerWidth / window.innerHeight, 0.05, 150);
  camera.position.set(0, 1.7, 7);

  // Ambient muy bajo – las antorchas y las luces de cuadro son la fuente principal
  scene.add(new THREE.AmbientLight(0x0d1a10, 0.22));
  hemiLight = new THREE.HemisphereLight(0x111a14, 0x030404, 0.16);
  scene.add(hemiLight);

  // Luz direccional de relleno (muy tenue, solo llena sombras profundas)
  dirLight1 = new THREE.DirectionalLight(0x5cbf82, 0.12);
  dirLight1.position.set(5, 12, 5);
  dirLight1.castShadow = true;
  dirLight1.shadow.mapSize.set(2048, 2048);
  dirLight1.shadow.camera.near = 0.5;
  dirLight1.shadow.camera.far = 80;
  dirLight1.shadow.camera.left = -25;
  dirLight1.shadow.camera.right = 25;
  dirLight1.shadow.camera.top = 25;
  dirLight1.shadow.camera.bottom = -25;
  dirLight1.shadow.bias = -0.0001;
  dirLight1.shadow.normalBias = 0.02;
  scene.add(dirLight1);

  dirLight2 = new THREE.DirectionalLight(0xffaa66, 0.07);
  dirLight2.position.set(-5, 10, -5);
  scene.add(dirLight2);

  return { scene, camera };
}

export function getScene(){ return scene; }
export function getCamera(){ return camera; }

export function torch(x, y, z, col, intensity = 2.2){
  const l = new THREE.PointLight(col, intensity, 12, 0.9);
  l.position.set(x, y, z);
  l.castShadow = true;
  l.shadow.mapSize.set(512, 512);
  l.shadow.bias = -0.005;
  scene.add(l);

  const flameMat = new THREE.MeshStandardMaterial({
    color: col,
    emissive: col,
    emissiveIntensity: 2.5,
    toneMapped: false
  });
  const flame = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 8), flameMat);
  flame.position.set(x, y, z);
  scene.add(flame);

  torches.push({ l, base: intensity, flame });
}

export function getTorches(){ return torches; }

export function setRoomLights(fogColor, audIdx){
  scene.fog.color.setHex(fogColor);
  // dirLight1 color shifts subtly per room
  const colors = [0x5cbf82, 0xc9a227, 0xd43a00];
  dirLight1.color.setHex(colors[audIdx] || 0xffffff);
}
