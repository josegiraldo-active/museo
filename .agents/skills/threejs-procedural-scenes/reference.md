# Procedural Reference

## Simple 2D noise (layer for terrain)

```javascript
function hash2(x, y) {
  return Math.sin(x * 127.1 + y * 311.7) * 43758.5453 % 1;
}

function valueNoise(x, y) {
  const ix = Math.floor(x), iy = Math.floor(y);
  const fx = x - ix, fy = y - iy;
  const a = hash2(ix, iy), b = hash2(ix + 1, iy);
  const c = hash2(ix, iy + 1), d = hash2(ix + 1, iy + 1);
  const ux = fx * fx * (3 - 2 * fx), uy = fy * fy * (3 - 2 * fy);
  return THREE.MathUtils.lerp(
    THREE.MathUtils.lerp(a, b, ux),
    THREE.MathUtils.lerp(c, d, ux),
    uy
  );
}
```

For production terrain prefer the same algorithm as `webgl_geometry_terrain` (read source).

## Modifier stack (mesh cleanup)

Official modifiers in examples:

- `SimplifyModifier` — LOD
- `SubdivisionModifier` — smooth
- `EdgeSplitModifier` — hard edges

## CSG

`webgl_geometry_csg` uses external CSG — evaluate if real-time cuts are required; otherwise model in Blender and export GLTF.

## Related skills

- `threejs-geometry`
- `threejs-shaders` — volume raymarch
- `threejs-official-examples-design`
