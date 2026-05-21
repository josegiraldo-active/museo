# Environment Reference

## Sky uniforms (typical ranges)

| Uniform | Range | Effect |
|---------|-------|--------|
| turbidity | 0–20 | Haze / pollution |
| rayleigh | 0–4 | Blue sky scatter |
| mieCoefficient | 0–0.1 | Sun halo |
| mieDirectionalG | 0–1 | Forward scatter |
| cloudCoverage | 0–1 | Cloud amount |
| cloudDensity | 0–1 | Cloud contrast |

## PMREM pipeline

1. Load HDR or cube
2. `PMREMGenerator.fromEquirectangular` or `fromCubemap`
3. Assign `scene.environment`
4. Dispose generator and source texture after prefilter

## Common issues

| Symptom | Fix |
|---------|-----|
| Black PBR mesh | Missing `scene.environment` or lights |
| Sky z-fighting | Render order; sky scale; camera far plane |
| Washed-out HDR | Lower `toneMappingExposure` |
| Fog banding | Slightly increase density; dither in post |

## Related skills

- `threejs-lighting` — shadow types, light probes
- `threejs-materials` — envMap on materials
- `threejs-official-examples-design` — pick correct official demo
