---
name: threejs-official-examples-design
description: Senior 3D design workflow for reproducing threejs.org official examples. Maps example categories to implementation recipes, addons, and project skills. Use when the user wants designs like threejs.org examples, references webgl_/webgpu_ demos, or asks for cinematic/procedural/environment looks from the official gallery.
---

# Three.js Official Examples Design

## Role

Act as senior 3D designer + Three.js developer. Treat [threejs.org/examples](https://threejs.org/examples/) as the design bible: find the closest official demo, read its source, adapt patterns to the project stack (CDN vs modules, r128 vs r160+).

## Workflow

1. **Classify the look** using the table below (or [examples-catalog.md](examples-catalog.md)).
2. **Open the official source**: `https://github.com/mrdoob/three.js/blob/dev/examples/<name>.html`
3. **List dependencies**: `three/addons/` imports (Sky, Water, EffectComposer, GLTFLoader, etc.).
4. **Match project stack**:
   - **ES modules** (recommended for new work): `import` from `three` and `three/addons/`.
   - **CDN legacy** (e.g. r128 in `museo_3d.html`): prefer built-in APIs; addons may need copying from `examples/jsm` or upgrading Three.js.
5. **Load the focused skill** for that category (environment, particles, procedural, cinematic).
6. **Implement minimal slice**: one hero effect first, then lights/shadows, then interaction.
7. **Tune like the demo**: exposure, fog, shadow map size, pixel ratio cap — official GUIs (`lil-gui`) document sane ranges.

## Category Map (quick)

| User wants | Official prefix / folder | Skill to load |
|------------|--------------------------|---------------|
| Sky, sunset, clouds | `webgl_shaders_sky`, `webgpu_sky` | `threejs-environment-design` |
| Ocean, water, caustics | `webgl_shaders_ocean`, `webgpu_water` | `threejs-environment-design` |
| Fog, height fog | `webgpu_fog_*`, scene `Fog` / `FogExp2` | `threejs-environment-design` |
| Bloom, DOF, film look | `webgl_postprocessing_*` | `threejs-postprocessing` + `threejs-cinematic-showcase` |
| Product / car / glass PBR | `webgl_materials_car`, `*_transmission` | `threejs-cinematic-showcase` |
| Terrain, hills | `webgl_geometry_terrain` | `threejs-procedural-scenes` |
| Organic blobs, noise volumes | `webgl_marchingcubes`, `webgl_volume_*` | `threejs-procedural-scenes` |
| Crowds, grass, sparks | `webgl_instancing_*`, `webgl_points_*` | `threejs-particles-instancing` |
| Character walk / skinning | `webgl_animation_*` | `threejs-animation` |
| Picking, orbit, FPS | `webgl_interactive_*`, `misc_controls_*` | `threejs` → `references/threejs-interaction.md` |
| Load GLTF hero asset | `webgl_loader_gltf` | `threejs` → `references/threejs-loaders.md` |

Full filename list: [examples-catalog.md](examples-catalog.md).

## Design Principles (from official demos)

- **Scale**: Large environments use huge sky meshes (`scale.setScalar(450000)` in sky demo) and camera `far` up to `2e6`.
- **Tone mapping**: `ACESFilmicToneMapping` + controlled `toneMappingExposure` (often 0.3–1.0).
- **Shadows**: `PCFSoftShadowMap` or `PCSS` examples for contact; match shadow camera frustum to scene bounds.
- **Performance**: `setPixelRatio(Math.min(devicePixelRatio, 2))`, instancing/BVH for many objects, disable unused passes.
- **Composition**: One focal subject + supporting environment; emissive accents for bloom demos.

## Minimal Module Bootstrap (match current three.js)

```html
<script type="importmap">
{
  "imports": {
    "three": "https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.js",
    "three/addons/": "https://cdn.jsdelivr.net/npm/three@0.180.0/examples/jsm/"
  }
}
</script>
<script type="module" src="main.js"></script>
```

Pin the same version for `three` and `three/addons/`. Docs: [threejs.org](https://threejs.org/).

## Anti-Patterns

- Do not reimplement `Sky`, `Water`, or `UnrealBloomPass` from scratch if the official addon/pass exists.
- Do not mix Three.js revisions (r128 globals + r180 modules in one page).
- Do not copy entire example files; extract only the effect + required assets.

## Project Skills (this repo)

| Skill | Scope |
|-------|--------|
| `threejs-environment-design` | Sky, water, fog, HDR env, lens flare |
| `threejs-particles-instancing` | Points, billboards, instancing, scatter |
| `threejs-procedural-scenes` | Terrain, extrude, marching cubes, noise |
| `threejs-cinematic-showcase` | PBR hero + post stack like gallery showcases |
| `threejs-fundamentals` … `threejs-shaders` | API depth per domain |

## Additional Resources

- [examples-catalog.md](examples-catalog.md) — categories from official `files.json`
- [design-checklist.md](design-checklist.md) — pre-ship visual QA
