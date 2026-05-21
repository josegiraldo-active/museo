---
name: threejs-environment-design
description: Three.js environment and atmosphere like official examples — Sky, Water, Ocean, fog, HDR/PMREM env maps, lens flares, ground-projected env. Use when building skies, oceans, outdoor scenes, sunsets, or HDR lighting matching webgl_shaders_sky / webgl_shaders_ocean / webgl_materials_envmaps demos.
---

# Three.js Environment Design

## Reference Examples

| Effect | Official example | Addon / API |
|--------|------------------|-------------|
| Procedural sky + sun | `webgl_shaders_sky` | `Sky` from `three/addons/objects/Sky.js` |
| Ocean surface | `webgl_shaders_ocean` | `Water` from `three/addons/objects/Water.js` |
| Exp fog | scene fog in many demos | `THREE.Fog` / `THREE.FogExp2` |
| HDR reflection | `webgl_materials_envmaps_hdr` | `RGBELoader` + `PMREMGenerator` |
| Ground-projected env | `webgl_materials_envmaps_groundprojected` | `GroundedSkybox` addon |
| Lens flare | `webgl_lensflares` | `Lensflare`, `LensflareElement` |

Sources: [threejs.org/examples](https://threejs.org/examples/) — read the matching `.html` before coding.

## Sky (official pattern)

```javascript
import * as THREE from 'three';
import { Sky } from 'three/addons/objects/Sky.js';

const sky = new Sky();
sky.scale.setScalar(450000);
scene.add(sky);

const sun = new THREE.Vector3();
const uniforms = sky.material.uniforms;

function updateSun(elevationDeg, azimuthDeg) {
  const phi = THREE.MathUtils.degToRad(90 - elevationDeg);
  const theta = THREE.MathUtils.degToRad(azimuthDeg);
  sun.setFromSphericalCoords(1, phi, theta);
  uniforms.sunPosition.value.copy(sun);
}

// Typical ranges from official GUI
uniforms.turbidity.value = 10;
uniforms.rayleigh.value = 3;
uniforms.mieCoefficient.value = 0.005;
uniforms.mieDirectionalG.value = 0.7;
uniforms.cloudCoverage.value = 0.4;
uniforms.cloudDensity.value = 0.4;

renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 0.5;

// In animate:
uniforms.time.value = performance.now() * 0.001;
```

**Design notes**: Match sun elevation to key `DirectionalLight` position. Large `camera.far` (e.g. `2000000`). Disable depth write on sky if layering issues occur.

## Fog (museum / jungle style)

```javascript
scene.fog = new THREE.FogExp2(0x071a0c, 0.024); // color, density
// or linear:
scene.fog = new THREE.Fog(0xcccccc, 10, 200);
```

Tune density with scene scale. Fog color should harmonize with sky / background.

## HDR Environment

```javascript
import { RGBELoader } from 'three/addons/loaders/RGBELoader.js';

const pmrem = new THREE.PMREMGenerator(renderer);
pmrem.compileEquirectangularShader();

new RGBELoader().load('textures/equirectangular/royal_esplanade_1k.hdr', (hdr) => {
  const envMap = pmrem.fromEquirectangular(hdr).texture;
  scene.environment = envMap;
  scene.background = envMap; // optional
  hdr.dispose();
  pmrem.dispose();
});
```

Apply to `MeshStandardMaterial` / `MeshPhysicalMaterial` via `envMapIntensity`.

## Water / Ocean

Use official `Water` addon (reflection + distortion). Requires reflective scene geometry and sun direction synced with sky.

For stylized low-poly water (no addon): animated `PlaneGeometry` + `MeshStandardMaterial` with normal map and `opacity` — lighter than full ocean shader.

## Outdoor Lighting Stack

```javascript
scene.add(new THREE.HemisphereLight(0x87ceeb, 0x362907, 0.6));
const sunLight = new THREE.DirectionalLight(0xfff5e6, 1.2);
sunLight.position.copy(sun).multiplyScalar(100);
sunLight.castShadow = true;
sunLight.shadow.mapSize.set(2048, 2048);
sunLight.shadow.camera.near = 0.5;
sunLight.shadow.camera.far = 500;
scene.add(sunLight);
```

## Version Note (this project)

`museo_3d.html` uses **r128 CDN** without addons. Options:

1. Upgrade to module + addons (recommended for Sky/Water).
2. Approximate with `FogExp2`, gradient canvas background, and `DirectionalLight` only.

## Additional Resources

- [reference.md](reference.md) — parameter tables and troubleshooting
