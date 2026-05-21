---
name: threejs-particles-instancing
description: Three.js particles, points, sprites, and instancing patterns from official examples — billboards, dynamic buffers, waves, scatter, BVH raycast. Use for crowds, foliage, sparks, star fields, or performance scenes like webgl_points_* and webgl_instancing_* demos.
---

# Three.js Particles and Instancing

## Choose the Pattern

| Goal | Official example | Technique |
|------|------------------|-----------|
| Textured quads facing camera | `webgl_points_billboards` | `Points` + `PointsMaterial` + `sizeAttenuation` |
| Animated particle field | `webgl_points_dynamic` | `BufferGeometry` + dynamic `position` attribute |
| Ripple / wave grid | `webgl_points_waves` | Plane vertices as points, sine in `animate` |
| Many identical meshes | `webgl_instancing_scatter` | `InstancedMesh` |
| Picking many instances | `webgl_instancing_raycast` | `InstancedMesh` + BVH |
| GPU morphed instances | `webgl_instancing_morph` | Instanced mesh + morph targets |

Gallery: [threejs.org/examples](https://threejs.org/examples/)

## Points / Billboards

```javascript
const count = 5000;
const positions = new Float32Array(count * 3);
for (let i = 0; i < count * 3; i++) {
  positions[i] = (Math.random() - 0.5) * 50;
}

const geometry = new THREE.BufferGeometry();
geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

const material = new THREE.PointsMaterial({
  size: 0.15,
  sizeAttenuation: true,
  map: spriteTexture,
  transparent: true,
  depthWrite: false,
  blending: THREE.AdditiveBlending,
});

const points = new THREE.Points(geometry, material);
scene.add(points);
```

**Design**: Soft circular sprite texture; additive blending for sparks; alpha for dust.

## InstancedMesh (scatter)

```javascript
const mesh = new THREE.InstancedMesh(geometry, material, count);
const dummy = new THREE.Object3D();
const color = new THREE.Color();

for (let i = 0; i < count; i++) {
  dummy.position.set(
    (Math.random() - 0.5) * 40,
    Math.random() * 10,
    (Math.random() - 0.5) * 40
  );
  dummy.rotation.y = Math.random() * Math.PI * 2;
  dummy.scale.setScalar(0.5 + Math.random() * 0.5);
  dummy.updateMatrix();
  mesh.setMatrixAt(i, dummy.matrix);

  color.setHSL(0.25 + Math.random() * 0.1, 0.6, 0.4);
  mesh.setColorAt(i, color);
}
mesh.instanceMatrix.needsUpdate = true;
if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
scene.add(mesh);
```

Use **one** draw call for trees, rocks, grass clumps, museum props.

## Wave Points (official-style motion)

```javascript
const positions = geometry.attributes.position;
for (let i = 0; i < positions.count; i++) {
  const x = positions.getX(i);
  const y = positions.getY(i);
  positions.setZ(i, Math.sin(x * 0.3 + time) * Math.cos(y * 0.3 + time) * 0.5);
}
positions.needsUpdate = true;
```

## Sprites (2D icons in 3D)

```javascript
const material = new THREE.SpriteMaterial({ map: texture, transparent: true });
const sprite = new THREE.Sprite(material);
sprite.scale.set(2, 2, 1);
scene.add(sprite);
```

See `webgl_sprites` for labeled markers.

## Performance

- Cap particle count on mobile (< 10k points without compute).
- Share one geometry/material per instanced type.
- Frustum cull: group instances in spatial chunks if world is huge.
- Use `webgl_instancing_performance` patterns before custom GPGPU.

## Project Hint

`museo_3d.html` builds many separate meshes — for dense vegetation consider `InstancedMesh` for repeated trees/rocks.

## Additional Resources

- [reference.md](reference.md) — BVH picking, interleaved buffers
