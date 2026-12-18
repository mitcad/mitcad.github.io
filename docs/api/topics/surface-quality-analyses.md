# Surface quality analyses

Zebra, Curvature Map, Isocurve Analysis and Environment Map: how smoothly faces join and how their surfaces bend. They are analyses only: no body, feature or export changes. Each is kept in the document as an [analysis](../topics/analyses.md) and works on `bodies` (all their faces) and on `faces` of other bodies (face references, `{"body": "F2.b0", "face": "F2:top"}`, which follow the model by their topological names); one of the two is needed, and a body picked whole takes in its faces.

```json
{"type": "zebra", "bodies": ["F2.b0"], "direction": "z", "stripes": 12, "width": 0.5}
{"type": "curvature", "faces": [{"body": "F2.b0", "face": "F2:top"}], "kind": "mean", "limit": 0.1}
{"type": "isocurve", "bodies": ["F2.b0"], "count": 10, "curvature": true}
{"type": "environment", "bodies": ["F2.b0"], "image": "/pictures/studio.png"}
```

| Type (default names) | Field | Value |
|---|---|---|
| all | `bodies` | body uids analysed whole (default none; always written) |
| all | `faces` | face references of other bodies (default none; written when there are any) |
| `zebra` (`Zebra1`, …) | `direction` | where the stripes come from: a plane's normal or a line's direction as Draft Analysis' `pull`; `null` (the default): the design's +Z |
| `curvature` (`Curvature1`, …) | `kind` | `gaussian` (the default; 1/mm²), `mean`, `maximum` or `minimum` (the larger or smaller principal curvature; 1/mm) |
| `isocurve` (`Isocurves1`, …) | `count` | u and v curves per face each, 1 to 100 (default 10): their density |
| `environment` (`Environment1`, …) | `image` | a picture file reflected in the faces; left out: the application's studio picture; an empty name is refused |

Other fields are refused, in commands and in design files. `add_analysis` and `edit_analysis` refuse settings out of range, neither a body nor a face, a reference in `faces` that is no face, a body that is not there at the marker and a Zebra direction that is neither a plane nor a line. The `analyses` query gives each its file form, a Zebra's with `stripe_direction` (the unit direction at the marker), or `error` (why a body or the direction is not there, in words). A design turned by Reorient turns a Zebra's direction as Draft Analysis' pull.

Curvatures are signed by the body's outside: positive where a face bulges outwards (a ball's outside, a shaft), negative where it is hollow (a bore), zero on a plane; a sphere of radius R has 1/R both ways, a cylinder 1/R round it and 0 along it. The kernel works them out exactly at each vertex of the faces' mesh from the surface's first and second fundamental forms (at a pole or an apex, where the surface has no normal, a point beside it); a mesh body's faces have none (null), and a vertex without one takes the mean of its triangles' other vertices that have one.

- **Zebra**: a point is in stripe `k` where the angle between its face's normal and the direction is between `k` and `k + 1` times 180° / `stripes`, dark in the first `width` of each (the stripes are the lines of equal light from the direction, isophotes). They jump where faces meet at an angle (G0 only), meet with a kink where faces are only tangent (G1), and run on smoothly across curvature continuous faces (G2). Each triangle is cut along the stripes' borders (the angle taken linear over it), so the stripes are sharp on a coarse mesh too; a coordinate within 1e-9 of a stripe's start is that start, so a plane facing the direction, against it or square to it is in one stripe.
- **Curvature Map:** the value of `kind` at each vertex.
- **Isocurve Analysis**: per face `count` curves along u and `count` along v, the held parameter at (i + 1) / (count + 1) of the face's parameter range, trimmed to the face (a curve crossing a hole is two pieces; their ends found on the boundary), as polylines within the mesh deviation of the curve, each point with the outward normal and the surface's normal curvature along the curve.
- **Environment Map:** the faces' mesh with each vertex's outward normal; the application reflects the picture in it by the camera's direction.

| Query | Fields | Result |
|---|---|---|
| `surface_analysis` | `analysis` (a definition as above with its `type`; a kept one as the `analyses` query lists it, its `name`, `visible`, `error` and `stripe_direction` left), `deviation` (mm; the 3MF export's 0.03 when left out), `geometry` (true; false: the numbers only) | `type`, and per type: **zebra** `direction` (unit), `stripes`, `width`, `bodies`: [{`body`, `name`, `faces` (count), `triangles`: {`dark`, `light`: [[x, y, z × 3], …]}, `dark_area`, `light_area` (mm²), `dark_triangles`, `light_triangles`}], and the four totals; **curvature** `kind`, `unit` (`1/mm^2` or `1/mm`), `limit` (given, else the largest magnitude), `automatic`, `bodies`: [{`body`, `name`, `faces`, `triangles`, `mesh`: {`positions` (x, y, z after each other), `indices` (three per triangle), `values` (per vertex, null for none)}, `min`, `min_at`, `max`, `max_at`}], `triangles`, `min`, `min_at`, `max`, `max_at`; **isocurve** `count`, `curvature`, `bodies`: [{`body`, `name`, `count` (curves), `points`, `curves`: [{`face` (its index among those analysed), `along` (`u` or `v`), `at` (0 to 1), `points`, `normals` (flat), `curvatures` (1/mm, null for none)}], `min`, `min_at`, `max`, `max_at`}], `curves`, `points`, the extremes, and with `curvature` `limit` and `automatic`; **environment** `image`, `bodies`: [{`body`, `name`, `faces`, `triangles`, `mesh`: {`positions`, `normals`, `indices`}}], `triangles` |

As Draft Analysis' query: a body is analysed where Print Analysis analyses it (its first shown occurrence, else its first), so everything is in design coordinates; a body, a face or the direction that is gone, or faces the kernel cannot mesh, answer `{"error": ...}`; settings out of range, a definition of another type or an unknown field are refused; run inside a model job, the query stops when the job is cancelled; results are kept by the body's shape, its placement, the mesh tolerance, the faces and the settings (the print cache).

In the application: Inspect › Zebra, Curvature Map, Isocurve Analysis and Environment Map (app/COMMANDS.md "Zebra, Curvature Map, Isocurve Analysis and Environment Map").
