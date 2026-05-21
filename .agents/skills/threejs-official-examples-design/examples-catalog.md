# Official Examples Catalog

Source: [three.js `examples/files.json`](https://github.com/mrdoob/three.js/blob/dev/examples/files.json). Browse live: [threejs.org/examples](https://threejs.org/examples/).

## webgl (core)

**Animation**: `webgl_animation_keyframes`, `webgl_animation_skinning_*`, `webgl_animation_walk`, `webgl_animation_multiple`

**Camera**: `webgl_camera`, `webgl_camera_array`, `webgl_camera_logarithmicdepthbuffer`

**Geometry / procedural**: `webgl_geometry_terrain`, `webgl_geometry_extrude_*`, `webgl_geometry_shapes`, `webgl_geometry_text*`, `webgl_geometry_csg`, `webgl_marchingcubes`

**Materials / PBR**: `webgl_materials_car`, `webgl_materials_physical_*`, `webgl_materials_envmaps*`, `webgl_materials_matcap`, `webgl_materials_toon`, `webgl_materials_video`

**Shaders / environment**: `webgl_shader`, `webgl_shader_lava`, `webgl_shaders_sky`, `webgl_shaders_ocean`

**Points / sprites**: `webgl_points_billboards`, `webgl_points_dynamic`, `webgl_points_sprites`, `webgl_points_waves`, `webgl_sprites`

**Instancing / LOD**: `webgl_instancing_*`, `webgl_lod`, `webgl_batch_lod_bvh`, `webgl_mesh_batch`

**Interaction**: `webgl_interactive_*`, `webgl_raycaster_*`

**Loaders**: `webgl_loader_gltf*` (start here for assets), format-specific loaders

**Shadow / light**: `webgl_shadowmap*`, `webgl_lights_physical`, `webgl_lightprobe*`, `webgl_lensflares`

**Mirror / portal**: `webgl_mirror`, `webgl_portal`, `webgl_refraction`

## webgl / postprocessing

`webgl_postprocessing`, `webgl_postprocessing_unreal_bloom`, `webgl_postprocessing_dof*`, `webgl_postprocessing_ssao`, `webgl_postprocessing_ssr`, `webgl_postprocessing_gtao`, `webgl_postprocessing_godrays`, `webgl_postprocessing_outline`, `webgl_postprocessing_afterimage`, `webgl_postprocessing_transition`

## webgl / advanced

`webgl_buffergeometry_*`, `webgl_gpgpu_*`, `webgl_volume_cloud`, `webgl_volume_perlin`, `webgl_shadowmap_csm`, `webgl_shadowmap_pcss`, `webgl_simple_gi`

## webgpu (wip)

Modern equivalents: `webgpu_water`, `webgpu_sky`, `webgpu_ocean`, `webgpu_postprocessing_*`, `webgpu_tsl_*` (node materials). Prefer WebGL examples unless the project already uses `WebGPURenderer`.

## misc / controls

`misc_controls_orbit`, `misc_controls_fly`, `misc_controls_pointerlock`, `misc_controls_transform`, `misc_controls_map`

## physics / xr / css

- **physics**: `physics_rapier_*`, `physics_ammo_*`
- **webxr**: `webxr_vr_*`, `webxr_ar_*`
- **css2d/3d**: `css2d_label`, `css3d_*`

## How to open source

```
https://github.com/mrdoob/three.js/blob/dev/examples/<example_id>.html
```

Example: `webgl_shaders_sky` → `examples/webgl_shaders_sky.html`
