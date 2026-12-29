# Simulation studies: plasticity from the material, tensile strength, plastic bodies

A stress–strain curve from the material, the tensile strength and plastic bodies in the Browser, for [Nonlinear simulation studies](../topics/nonlinear-simulation-studies.md).

- **A plastic body's law comes from its material by default.** An entry of a nonlinear study's `plastic` list with only its `body` (neither `tangent_modulus` nor `curve`) hardens along its material's `stress_strain_curve` (the material the study gives the body, else the body's own), the same `[strain, true stress in MPa]` form from the yield point on. The study's own values stay as an override: a `curve` of the study's replaces the material's, and a `tangent_modulus` makes the hardening bilinear from the study's `yield_strength`, else the material's. A `yield_strength` without a `tangent_modulus` is refused (`Bar: plastic body Body1: a yield strength of its own goes with a tangent modulus; without one it takes its material's stress–strain curve`): a curve starts at its own yield point.

```json
{"cmd": "edit_simulation_study", "name": "Pull",
 "nonlinear": {"steps": 4, "plastic": [{"body": "F1.b0"}]}}
```

- **No law:** a plastic body whose study gives no law and whose material has no curve is a problem of `simulation_check` (`body Body1: plasticity needs a stress–strain curve or a tangent modulus: the material gives no stress–strain curve and the study neither`), as is a material curve the analysis refuses (`body Body1: the stress–strain curve of Steel must have its points past yield in order of growing plastic strain (…)`).
- **The results follow the material's curve:** the study's results key takes the curve its plastic bodies read, so a change of the material's curve makes the results out of date (`current: false`) as any change of the study does.
- **`simulation_studies`** answers per nonlinear study with plastic bodies also `plastic_bodies`, the Browser's rows under the study: per plastic body (in the order of `plastic`; one the study does not have is left out) its `body`, `name`, `law` (`bilinear`, `curve`, or `none` when neither the study nor the material gives one), `from_material` (the material's curve, or a bilinear law's yield strength) and, when the law cannot be used, `problem` in words (the texts above, without the body's name).
- **Tensile strength with the results:** `simulation_results` and `solve_simulation_study` answer per case (not for a modal or buckling study's mode shapes, whose stresses are relative) `max_von_mises`'s `tensile_strength` (MPa: that of the material of the body the largest von Mises stress is in; null when it gives none) and `min_tensile_factor` (`value` and `at`: the lowest tensile strength over the averaged von Mises stress, over the bodies whose material gives a tensile strength, as `min_safety_factor` is the yield strength's; null when none does).
