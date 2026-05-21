# Cinematic Showcase Reference

## EffectComposer order

```
RenderPass → [SSAO] → [SSR] → UnrealBloomPass → OutputPass
```

Always end with `OutputPass` when using modern color management.

## Exposure vs bloom

| Scene | exposure | bloom strength |
|-------|----------|----------------|
| Dark interior | 0.4–0.8 | 0.3–0.8 |
| Outdoor HDR | 0.5–1.0 | 0.2–0.6 |
| Sci-fi emissive | 0.8–1.2 | 1.0–2.0 |

## GLTF material features (examples)

| Feature | Example |
|---------|---------|
| Sheen (fabric) | `webgl_loader_gltf_sheen` |
| Iridescence | `webgl_loader_gltf_iridescence` |
| Transmission | `webgl_loader_gltf_transmission` |
| Variants | `webgl_loader_gltf_variants` |

## Resize

```javascript
composer.setSize(width, height);
bloom.resolution.set(width, height);
```

## Related skills

- `threejs-postprocessing`
- `threejs-materials`
- `threejs-loaders` (in `threejs/references/`)
- `threejs-official-examples-design`
