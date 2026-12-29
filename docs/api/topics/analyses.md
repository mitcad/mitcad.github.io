# Analyses

Analyses kept in the document: the browser's Analysis folder. Each is a `def` with a `type`:

| `type` | Default names | What it is | The `analyses` query adds |
|---|---|---|---|
| `section` | `Section1`, … | [Section Analysis](../topics/section-analysis.md) | `section` {`origin`, `normal`} |
| `print` | `Print1`, … | a [print analysis](../topics/print-analysis.md): its bodies, bed face and settings | `down` (the print direction at the marker) |
| `draft` | `Draft1`, … | a [draft analysis](../topics/draft-analysis.md): its bodies, pull direction, flip, angle and refinement | `pull_direction` (the unit pull at the marker) |
| `point_cloud_deviation` | `Deviation1`, … | a [point cloud deviation](../topics/point-clouds.md#point-cloud-deviation): its cloud, body, faces, tolerance, sample count, sign and colour limit | — |
| `min_radius` | `MinRadius1`, … | a [minimum radius analysis](../topics/minimum-radius-analysis.md) | — |
| `minimum_distance` | `MinDistance1`, … | a [minimum distance](../topics/minimum-distance.md): its two selections' picks and its clearance | — |
| `zebra`, `curvature`, `isocurve`, `environment` | `Zebra1`, `Curvature1`, `Isocurves1`, `Environment1`, … | a [surface quality analysis](../topics/surface-quality-analyses.md): its bodies and faces and its settings | a Zebra's `stripe_direction` |
| `accessibility` | `Accessibility1`, … | an [accessibility analysis](../topics/accessibility-analysis.md): its bodies, method, direction or plane, flip, tool radius and obstacles | `approach` (where the tool comes from at the marker) |
| `interference` | `Interference1`, … | an [interference check](../topics/interference.md) | — |
| `thickness` | `Thickness1`, … | a [thickness analysis](../topics/thickness-analysis.md) | `limits` |
| `manufacturing` | `Manufacturing1`, … | a [manufacturing check](../topics/manufacturing-check.md) | — |
| `curvature_comb` | `CurvatureComb1`, … | a [curvature comb](../topics/curvature-comb.md) | — |
| `symmetry` | `Symmetry1`, … | a [symmetry check](../topics/symmetry-check.md) | `plane` {`origin`, `normal`} |
| `surface_type` | `SurfaceType1`, … | a [surface type analysis](../topics/surface-type-analysis.md): its bodies and faces | — |
| `tolerance_stack` | `ToleranceStack1`, … | a [tolerance stack](../topics/tolerance-stack.md): its chain of dimensions, direction, gap and target | — |

Each analysis gets `error` in the `analyses` query instead, in words, while what it needs is not there at the marker (a body, a face, a reference, an obstacle, a cloud); the analysis stays and the application shows it red with the reason. Each kind's own section says which.

| Command | Fields | Result |
|---|---|---|
| `add_analysis` | `def`, `name` (the next free one of the type's default names, above, when left out) | `name`; undo step `Add Section1`. It is shown and the others are hidden; an interference check and a tolerance stack are never shown and leave the others as they are |
| `edit_analysis` | `name`, `def`, `visible` (optional: true shows it and hides the others, false hides it; as it was when left out; true is refused for an interference check and a tolerance stack) | undo step `Edit Section1` unless nothing changes |
| `set_analysis_visible` | `name`, `visible` | undo step `Show Section1` / `Hide Section1` unless nothing changes; showing hides the others. Showing an interference check or a tolerance stack is refused in words, hiding it changes nothing |
| `rename_analysis` | `name`, `new_name` | undo step `Rename Section1` |
| `delete_analysis` | `name` | undo step `Delete Section1` |
| `duplicate_analysis` | `name`, `new_name` (`Section1 (2)`, the next free number, when left out) | `name`; undo step `Duplicate Section1`. The copy stands right after it and is not shown; a broken one is copied too |

| Query | Fields | Result |
|---|---|---|
| `analyses` |  | the analyses in the order added: `name`, `type`, `visible`, the `def`'s fields, and what its type adds (above) or `error` |

- At most one analysis is shown at a time: one section cuts the bodies. Showing one hides the others, also in a file read with several shown (the first shown stays). An interference check and a tolerance stack are never shown.
- Analyses change no geometry and recompute nothing. They are saved in the design file (`"analyses": [...]`, each in its file form with `"visible"` only when false, left out when there are none; files without it have none), and the comparison of versions lists them by name.
- A reference of a definition (a face, an edge, a plane) follows the model by its topological name, as features' do. A reference's `occurrence` is a path from the root (`"O1/O3"`): a component's face, edge or datum is moved through it into design coordinates; left out for the root, or inferred when the component is placed once (a component placed more than once needs it). Assembly moves rewrite the paths.
