---
name: threejs-cinematic-showcase
description: Cinematic Three.js showcase scenes like official examples — hero GLTF, PBR car/glass materials, ACES tone mapping, Unreal bloom, DOF, SSR, contact shadows. Use for product shots, museum hero exhibits, or high-end visuals matching webgl_materials_car / webgl_postprocessing_unreal_bloom / webgl_loader_gltf demos.
---

# Three.js Cinematic Showcase

## Target Look

Official gallery showcases combine:

1. **Hero asset** (GLTF with animations)
2. **Physical materials** (clearcoat, transmission, sheen)
3. **Image-based lighting** (HDR env)
4. **Post stack** (bloom + output pass, optional DOF/SSAO)
5. **ACES tone mapping** with tuned exposure

References: [threejs.org/examples](https://threejs.org/examples/) — `webgl_loader_gltf`, `webgl_materials_car`, `webgl_postprocessing_unreal_bloom`.

## Renderer Baseline

```javascript
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
```

## Hero GLTF

```javascript
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const gltf = await loader.loadAsync('models/artifact.glb');
const model = gltf.scene;
model.traverse((o) => {
  if (o.isMesh) {
    o.castShadow = o.receiveShadow = true;
  }
});
scene.add(model);

const mixer = new THREE.AnimationMixer(model);
if (gltf.animations[0]) {
  mixer.clipAction(gltf.animations[0]).play();
}
```

Draco/KTX2: follow `webgl_loader_gltf_compressed` when assets are large.

## Physical / Car Materials

```javascript
// Polished metal + paint (simplified car pattern)
const body = new THREE.MeshPhysicalMaterial({
  color: 0xb32020,
  metalness: 0.4,
  roughness: 0.3,
  clearcoat: 1,
  clearcoatRoughness: 0.1,
  envMapIntensity: 1,
});

// Glass
const glass = new THREE.MeshPhysicalMaterial({
  color: 0xffffff,
  metalness: 0,
  roughness: 0,
  transmission: 1,
  thickness: 0.5,
  ior: 1.5,
});
```

See `webgl_materials_physical_transmission`, `webgl_loader_gltf_transmission`.

## Bloom Stack (official)

```javascript
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));

const bloom = new UnrealBloomPass(
  new THREE.Vector2(innerWidth, innerHeight),
  1.5, 0.4, 0.85
);
bloom.threshold = 0;
bloom.strength = 1;
bloom.radius = 0.5;
composer.addPass(bloom);
composer.addPass(new OutputPass());

// animate: composer.render();
```

**Design**: Emissive trim on hero; bloom `threshold` > 0 to avoid washing sky. Tie `renderer.toneMappingExposure` to GUI like bloom demo (`Math.pow(exposure, 4)` in official UI).

## Lighting for Showcases

```javascript
scene.add(new THREE.AmbientLight(0xcccccc, 0.4));
const key = new THREE.DirectionalLight(0xffffff, 2);
key.position.set(5, 10, 5);
key.castShadow = true;
scene.add(key);

const rim = new THREE.DirectionalLight(0x88aaff, 0.8);
rim.position.set(-5, 5, -5);
scene.add(rim);
```

Add `RectAreaLight` for studio setups (`webgl_lights_rectarealight`).

## Camera

```javascript
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const camera = new THREE.PerspectiveCamera(40, aspect, 1, 100);
camera.position.set(-5, 2.5, -3.5);
const controls = new OrbitControls(camera, renderer.domElement);
controls.maxPolarAngle = Math.PI * 0.5;
controls.minDistance = 3;
controls.maxDistance = 8;
```

## Optional Passes

| Pass | Example |
|------|---------|
| DOF | `webgl_postprocessing_dof2` |
| SSAO / GTAO | `webgl_postprocessing_ssao`, `webgl_postprocessing_gtao` |
| SSR | `webgl_postprocessing_ssr` |
| Contact shadows | `webgl_shadow_contact` |

Load `threejs-postprocessing` skill for pass chaining rules.

## Museum Exhibit Adaptation

- One hero mesh per room + instanced props
- Warm key light for historical wood (`MeshStandardMaterial` roughness 0.9)
- Subtle bloom on emissive lanterns only
- Keep `PointerLockControls` separate from Orbit showcase mode

## Additional Resources

- [reference.md](reference.md) — post chain order, exposure table
