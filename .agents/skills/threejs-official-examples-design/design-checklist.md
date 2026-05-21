# Visual QA Checklist (official-demo quality)

## Scene

- [ ] Units consistent (1 unit ≈ 1 meter for architectural scenes)
- [ ] Camera near/far fitted (no z-fighting, no clipping sky)
- [ ] `scene.background` or sky mesh fills horizon without seams

## Lighting

- [ ] Key + fill + rim (or HDRI env) — not flat ambient-only
- [ ] Shadow frustum tight on casters; `bias` / `normalBias` tuned
- [ ] Physical lights use realistic intensity units when using `PhysicalMaterial`

## Materials

- [ ] PBR: color + normal + roughness (+ metalness) where needed
- [ ] `envMap` / `scene.environment` for reflections
- [ ] Emissive only on elements that should bloom

## Post

- [ ] `OutputPass` or correct color space on composer chain
- [ ] Bloom threshold excludes background sky if undesired
- [ ] FXAA/SMAA when sharp UI overlays exist

## Performance

- [ ] `pixelRatio` capped at 2
- [ ] Instancing or merge for >500 identical meshes
- [ ] Dispose geometries/materials/textures on teardown

## Accessibility / UX

- [ ] `OrbitControls` or project controls documented
- [ ] Resize handler updates camera + composer + passes
- [ ] Reduced motion: optional pause on `prefers-reduced-motion`
