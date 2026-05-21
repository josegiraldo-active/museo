# Particles and Instancing Reference

## BufferGeometry custom attributes

Official advanced examples add `color`, `size`, or `aPhase` attributes:

```javascript
geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
```

Use `ShaderMaterial` when per-particle variation exceeds `PointsMaterial` limits.

## InstancedMesh raycast

Import `MeshBVH` / accelerated raycast from `webgl_instancing_raycast` when clicking individual instances.

## Interleaved buffers

`webgl_buffergeometry_instancing_interleaved` — one VBO for position+normal+uv; best for mobile bandwidth.

## Blending modes

| Effect | Blending |
|--------|----------|
| Fire/sparks | `AdditiveBlending` |
| Smoke | `NormalBlending`, low alpha |
| Leaves | `NormalBlending`, alpha test |

## Related skills

- `threejs-geometry` — BufferGeometry basics
- `threejs-shaders` — custom particle shaders
- `threejs-official-examples-design`
