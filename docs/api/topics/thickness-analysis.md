# Thickness analysis

Every face of bodies coloured by the wall thickness behind it, with a minimum and a maximum marking the walls too thin and too thick for a moulded, cast or printed part. It is an analysis only: no body, feature or export changes.

The walls are the rays [Print analysis](../topics/print-analysis.md) casts for its thin walls (on the same mesh): from sample points on each triangle of the body's mesh, a ray along the surface's inward normal to where it leaves the material, rays that only cross an edge left out. Here every ray is kept, not only the thinnest: a triangle's wall is the shortest ray of its samples, and the surface is coloured in pieces, a triangle whole where its samples agree (within 0.05 mm or 2 %), else the pieces of the finer subdivision a triangle thin in part gets, so a large triangle under a boss and beside it shows both walls. Those finer rays are the only rays beyond the ones Print Analysis casts. The thinnest and the thickest wall, and whether a wall is under the minimum or over the maximum, are [measured on the exact faces](../topics/print-analysis.md) as Print Analysis' thin walls are, so `thinnest` is the same number there, here and in the Manufacturing Check; the other pieces' `values` on curved faces are within the mesh's deviation. The method is a ray, not the largest ball that fits: on flat and gently curved walls it is the wall's thickness; at sharp corners and cones it differs, and from a narrow face (a rim, a plate's side) the ray runs along the wall and reads its length.

A thickness analysis is kept in the document as an [analysis](../topics/analyses.md) with `"type": "thickness"` (default name `Thickness1`, `Thickness2`, …):

```json
{"type": "thickness", "bodies": ["F2.b0"], "minimum": 1.5, "maximum": 4,
 "rules": false, "scale": "limits"}
```

| Field | Value |
|---|---|
| `bodies` | body uids whose every face is analysed; at least one |
| `minimum` | mm, greater than 0: walls thinner than it are marked; left out: the Plastic Rules' `min_thickness` (with `rules`), else 0.8 mm (Print Analysis' minimum wall) |
| `maximum` | mm, greater than the minimum: walls thicker than it are marked; left out: the Plastic Rules' `max_thickness` (with `rules`, when above the minimum), else none |
| `rules` | true (the default, left out of the file): limits left out are the design's [Plastic Rules](../topics/plastic-part-features.md#plastic_rule)'; false: their defaults |
| `scale` | `found` (the default, left out): the colours from the thinnest wall found to the thickest; `limits`: from the minimum to the maximum (to the thickest found without a maximum) |

The Plastic Rules are the `plastic_rule` features before the marker that are not suppressed; of them, the first in the timeline that gives a `min_thickness` (a `max_thickness`) gives the minimum (the maximum). Other fields are refused, in commands and in design files. `add_analysis` and `edit_analysis` refuse an analysis without a body, a limit of 0 or less, a maximum not above the minimum, a scale other than the two and a body that is not there at the marker. The `analyses` query gives each its file form with `limits` (`minimum`, `minimum_from`, `maximum`, `maximum_from`: the limits as used and where each comes from, `given`, `rules` or `default`), and `error` when a body is gone (the analysis stays and the application shows it red with the reason). A change of the Plastic Rules changes `limits`, so the application computes a shown analysis again. Reorient and moves to other components change nothing in it: bodies are kept by uid.

| Query | Fields | Result |
|---|---|---|
| `thickness_analysis` | `bodies` (every body at the marker when empty or left out), `minimum`, `maximum`, `rules`, `scale` as above, `deviation` (mm, the mesh; the 3MF export's 0.03 when left out), `triangles` (true; false: the numbers only) | `minimum`, `minimum_from`, `maximum` (null for none), `maximum_from`, `scale`, `low` and `high` (the colour scale's ends, mm), `thinnest` (mm) with `thinnest_at` (the sample point), `thinnest_to` (the other side), `thinnest_body` and `thinnest_body_name`, `thickest` likewise, `area` (mm²), `thin_area` and `thin_regions` (the walls under the minimum: their area and connected groups), `thick_area` and `thick_regions` (over the maximum; 0 without one), `bodies`: [{`body`, `name`, `area`, `thinnest`, `thinnest_at`, `thinnest_to`, `thickest`, `thickest_at`, `thickest_to`, `thin_area`, `thin_regions`, `thin_pieces`, `thick_area`, `thick_regions`, `thick_pieces`, `pieces` (their count), `mesh`: {`positions`: 9 numbers per piece, `values`: each piece's wall in mm, null where its ray met no other side}, `thin`: the walls under the minimum [[x, y, z, x, y, z, x, y, z], …]}] |

The walls under the minimum are Print Analysis' thin walls for that minimum (`print_thickness`' pieces and regions: pieces that touch, and the two sides of one wall); the walls over the maximum are the pieces whose wall is above it, their regions the triangles holding them that share a corner, and the two sides of one wall. A wall equal to a limit is within it. A body is analysed where Print Analysis analyses it (its first shown occurrence, else its first), so places and pieces are in design coordinates. A body that is gone or a mesh the kernel cannot make answers `{"error": ...}`; limits out of range or an unknown field are refused. It runs as a model job; the rays stop when the job is cancelled. The walls are kept by the body's shape, its placement, the mesh tolerance and the minimum, and the answer also by the maximum (the print cache), so a new maximum or scale casts no ray (the walls near a new maximum are measured on the exact faces) and showing an analysis again computes nothing. `model_render`'s `thickness_analysis` overlay (docs/mcp.md, Overlays) draws the same walls.

In the application: Inspect › Thickness Analysis (app/COMMANDS.md "Thickness Analysis").
