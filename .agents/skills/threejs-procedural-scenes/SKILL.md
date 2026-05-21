---
name: threejs-procedural-scenes
description: Procedural Three.js scenes like official examples — terrain heightmaps, extruded shapes, marching cubes, noise volumes, CSG, splines. Use for organic landscapes, abstract sculptures, text geometry, or voxel-style worlds matching webgl_geometry_terrain / webgl_marchingcubes / webgl_geometry_extrude_* demos.
---

# Three.js Procedural Scenes

## Reference Examples

| Look | Example | Approach |
|------|---------|----------|
| Heightmap terrain | `webgl_geometry_terrain` | Plane segments + displaced Y from texture/data |
| Vector text / logos | `webgl_geometry_text` | `FontLoader` + `TextGeometry` |
| 2D shape extrusion | `webgl_geometry_extrude_shapes` | `ExtrudeGeometry` from `Shape` |
| Organic metaballs | `webgl_marchingcubes` | `MarchingCubes` addon + scalar field |
| 3D noise cloud | `webgl_volume_perlin`, `webgl_volume_cloud` | 3D texture / raymarch shaders |
| spline paths | `webgl_geometry_spline_editor` | `CatmullRomCurve3`, `TubeGeometry` |
| CSG boolean | `webgl_geometry_csg` | `three-bvh-csg` or similar |

Browse: [threejs.org/examples](https://threejs.org/examples/)

## Terrain (heightmap)

```javascript
const size = 64;
const geometry = new THREE.PlaneGeometry(100, 100, size, size);
geometry.rotateX(-Math.PI / 2);

const positions = geometry.attributes.position;
for (let i = 0; i < positions.count; i++) {
  const x = positions.getX(i);
  const z = positions.getZ(i);
  const h = fbmNoise(x * 0.02, z * 0.02); // project noise fn
  positions.setY(i, h * 8);
}
positions.needsUpdate = true;
geometry.computeVertexNormals();

const mesh = new THREE.Mesh(
  geometry,
  new THREE.MeshStandardMaterial({ color: 0x3d5c3a, roughness: 0.95, flatShading: false })
);
mesh.receiveShadow = true;
scene.add(mesh);
```

**Design**: Low-frequency noise for hills; steeper cliffs = higher frequency + erosion mask. Raycast terrain for walking (`webgl_geometry_terrain_raycast`).

## Extrude Shapes

```javascript
const shape = new THREE.Shape();
shape.moveTo(0, 0);
shape.lineTo(2, 0);
shape.quadraticCurveTo(3, 1, 2, 2);
shape.lineTo(0, 2);
shape.lineTo(0, 0);

const geometry = new THREE.ExtrudeGeometry(shape, {
  depth: 0.5,
  bevelEnabled: true,
  bevelThickness: 0.05,
  bevelSize: 0.05,
  bevelSegments: 2,
});
```

Use for badges, architectural mouldings, exhibit plinths.

## Curves and Tubes (project pattern)

Matches tube trees / paths in procedural exhibits:

```javascript
const curve = new THREE.CatmullRomCurve3([
  new THREE.Vector3(0, 0, 0),
  new THREE.Vector3(0.1, 0.8, 0.05),
  new THREE.Vector3(-0.05, 1.6, -0.1),
]);
const tube = new THREE.TubeGeometry(curve, 64, 0.14, 8, false);
```

## Marching Cubes (organic blobs)

```javascript
import { MarchingCubes } from 'three/addons/objects/MarchingCubes.js';

const effect = new MarchingCubes(64, new THREE.MeshStandardMaterial(), true, true);
effect.scale.set(10, 10, 10);
scene.add(effect);

// Each frame: add metaballs to field, then update()
effect.reset();
effect.addBall(x, y, z, strength, subtract);
effect.update();
```

Best for lava lamp, molecular, or abstract art pieces — not for large open worlds.

## Text Geometry

```javascript
import { FontLoader } from 'three/addons/loaders/FontLoader.js';
import { TextGeometry } from 'three/addons/geometries/TextGeometry.js';

const loader = new FontLoader();
loader.load('fonts/helvetiker_regular.typeface.json', (font) => {
  const geometry = new TextGeometry('MUSEO', {
    font,
    size: 0.5,
    depth: 0.1,
    curveSegments: 12,
    bevelEnabled: true,
    bevelThickness: 0.02,
    bevelSize: 0.01,
  });
  geometry.center();
  scene.add(new THREE.Mesh(geometry, material));
});
```

## Workflow

1. Blockout with primitives (`Box`, `Cylinder`, `Group`).
2. Replace hero pieces with procedural geometry.
3. Bake static terrain; animate only uniforms or control points.
4. `computeVertexNormals()` after displacements.

## Additional Resources

- [reference.md](reference.md) — noise snippets, CSG notes
