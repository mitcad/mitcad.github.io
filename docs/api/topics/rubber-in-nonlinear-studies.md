# Rubber in nonlinear studies

A material's `rubber` gives the law a nonlinear study calculates a body of rubber or TPU by; with it, or without, a nonlinear study with large displacements takes contacts that open and slide:

```json
{"cmd": "edit_material", "id": "seal", "properties": {"rubber":
  {"law": "mooney_rivlin", "c10": 0.35, "c01": 0.15, "max_stretch": 2}}}
{"cmd": "edit_material", "id": "strip", "properties": {"rubber":
  {"law": "yeoh", "curve": [[1, 0], [1.2, 0.5], [1.6, 1.1], [2, 1.5], [2.5, 2.1]]}}}
{"cmd": "edit_material", "id": "foot", "properties": {"rubber": {"shore_a": 70}}}
```

- **`rubber`** (whole; `null` takes it away): `law` (`neo_hookean`, the default, with `c10`; `mooney_rivlin` with `c10` and `c01`; `yeoh` with `c10`, `c20` and `c30`; MPa) and one of three: the constants, with `max_stretch` (above 1) when it is known how far they hold; `curve`, a tensile test's `[stretch, nominal stress in MPa]` points (the stretch the length over the undeformed one, the stress the force over the undeformed section), to which the constants are fitted; `shore_a` (20 to 95), from which a rough neo-Hookean stiffness follows (Gent 1958). `bulk_modulus` (MPa) is optional: left out, it follows from `poissons_ratio` when that is below 0.5, else it is 2000 MPa. Values that give no usable law are refused in words (`The rubber's values cannot be used: the Yeoh law takes the constants C10, C20, C30`).
- **No values are bundled**: no public source of them with a license that lets them be passed on was found, neither for a TPU 95A nor for a common sealing rubber.
- **The study**: nothing is set in it: each body whose material has a `rubber` follows it. Without a `youngs_modulus`, or a `poissons_ratio` below 0.5, the material has its law's at a small stretch, which the other kinds of study calculate with.
- **Contacts** (`separating`, `frictionless`, `friction`) of a nonlinear study may slide far: they are paired anew as the bodies move. A body may be held by its contacts alone. Both `sides` with the same faces, or `itself` with a body in place of them: the body touches itself there. A static study's contacts are for small sliding and elastic materials.
- **Check**: rubber and these contacts need `large_displacements` and the solver `auto` or `direct`; a body of rubber cannot be in `plastic`. The `notes` say of rubber in a linear study that its results hold only for a small stretch, of a Shore A estimate that it is rough, of constants without `max_stretch` that the results cannot warn, of a printed rubber (class `fdm_plastic`) that its infill, walls and layers are not in the study, and of a body as soft as rubber without a law that it is calculated as linear elastic.
- **Results** (`simulation_results`): each of `nonlinear.steps` has `max_stretch` (`value`, `at`, `body`: the largest principal stretch of the bodies of rubber); `nonlinear.squeeze` lists each `displacement` support that moves its faces with its `direction` and `points` per step: `distance` (mm) and `force` (N, how hard it pushes that way), empty when the study has changed since; each case has its `contacts` as a static study's. `warnings` names a body stretched past its material's curve or `max_stretch`. `simulation_field` takes `stretch` (no unit; large displacements only) and the contact quantities. The report has the law, the fitted curve over its points, the stretch, the contacts and the force over the movement as a chart, in either unit system.
- **Limits**: no creep, relaxation, softening of the first stretches, heat or ageing; no pressure of a fluid behind a seal but one given as a load; no bolts.

| Query | Fields | Result |
|---|---|---|
| `rubber_fit` | `material` (an id of the design) or `rubber` (the object above, to try before a material has it; `poissons_ratio`), `units` (`metric`, the default: MPa; `imperial`: psi) | `law`, `title`, `source` (`constants`, `curve`, `shore_a`), `estimate` and `estimate_source`, `constants`, `shear_modulus`, `youngs_modulus`, `poissons_ratio`, `bulk_modulus`, `range` (the curve's lowest and highest stretch) and `holds_to` (null when not known), `deviation` (the largest from a point, a share of its stress), `measured` and `fitted` (`[stretch, stress]` points to draw), `unit`, and with a curve `laws`: each law's `deviation` or `problem` |

```json
{"query": "rubber_fit", "material": "strip", "units": "metric"}
```

Values that give no usable law are refused in the words of `edit_material`. The Materials window's Rubber group tries what is typed with this query.

Materials files carry it (`rubber_law` and the others).
