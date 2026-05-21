import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { VignetteShader } from 'three/addons/shaders/VignetteShader.js';
import { GammaCorrectionShader } from 'three/addons/shaders/GammaCorrectionShader.js';
import { FXAAShader } from 'three/addons/shaders/FXAAShader.js';

let renderer, composer, bloomPass, fxaaPass;

export function initRenderer(canvas, scene, camera){
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.76;   // cinematic dark-museum feel
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  // Post-processing stack
  composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));

  bloomPass = new UnrealBloomPass(
    new THREE.Vector2(window.innerWidth, window.innerHeight),
    0.28, // strength  – solo flamea antorchas y emissives, no baña la sala
    0.55, // radius
    0.86  // threshold – umbral más alto para disparar menos objetos
  );
  composer.addPass(bloomPass);

  const vignettePass = new ShaderPass(VignetteShader);
  vignettePass.uniforms['offset'].value = 0.92;
  vignettePass.uniforms['darkness'].value = 1.35;  // viñeta más profunda
  composer.addPass(vignettePass);

  composer.addPass(new ShaderPass(GammaCorrectionShader));

  fxaaPass = new ShaderPass(FXAAShader);
  fxaaPass.material.uniforms['resolution'].value.set(
    1 / (window.innerWidth * renderer.getPixelRatio()),
    1 / (window.innerHeight * renderer.getPixelRatio())
  );
  composer.addPass(fxaaPass);

  return renderer;
}

export function getRenderer(){ return renderer; }
export function getComposer(){ return composer; }

export function onResize(camera){
  const w = window.innerWidth;
  const h = window.innerHeight;
  const pr = renderer.getPixelRatio();
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setSize(w, h);
  composer.setSize(w, h);
  if(bloomPass) bloomPass.resolution.set(w, h);
  if(fxaaPass) fxaaPass.material.uniforms['resolution'].value.set(1 / (w * pr), 1 / (h * pr));
}

export function render(scene, camera){
  composer.render();
}
