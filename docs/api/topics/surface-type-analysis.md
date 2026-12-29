# Surface type analysis

Which kind of surface each face is: the faces of bodies, or faces picked, colored by the type of their surface. It is an analysis only: no body, feature or export changes. The kernel tells each face's type in seven classes:

| Class | Faces |
|---|---|
| `planar` | on a plane |
| `cylindrical` | on a cylinder |
| `conical` | on a cone |
| `spherical` | on a sphere |
| `toroidal` | on a torus |
| `spline` | on a B-spline or Bézier surface that is none of the above |
| `other` | on a surface of revolution, of extrusion, an offset surface or another kind |

A face stored as a B-spline or Bézier surface that lies within 1e-7 mm of a plane, cylinder, cone, sphere or torus (the same recognition as the canonical surfaces of Simplify) is in that surface's class, and the class counts it among its `spline_faces` too.

It is kept in the document as an [analysis](../topics/analyses.md) with `"type": "surface_type"` (default name `SurfaceType1`, `SurfaceType2`, …), on `bodies` and on `faces` of other bodies as the [surface quality analyses](../topics/surface-quality-analyses.md) are, with no settings of its own:

```json
{"type": "surface_type", "bodies": ["F2.b0"], "faces": [{"body": "F4.b0", "face": "F4:side"}]}
```

| Field | Value |
|---|---|
| `bodies` | body uids analysed whole (default none; always written) |
| `faces` | face references of other bodies (default none; written when there are any) |

Other fields are refused, in commands and in design files. `add_analysis` and `edit_analysis` refuse neither a body nor a face, a reference in `faces` that is no face, and a body or face that is not there at the marker. The `analyses` query gives each its file form, or `error` (why a body or face is not there, in words). A design turned by Reorient keeps it as it is, and assembly moves rewrite its body uids and face references as the surface quality analyses'.

| Query | Fields | Result |
|---|---|---|
| `surface_type_analysis` | `bodies` (all at the marker but a [reference wing](../topics/wing-structure-ribs-and-spars-made-to-a-wing.md) when empty and no `faces`), `faces`, `deviation` (mm; the 3MF export's 0.03 when left out), `triangles` (true; false: the numbers only) | `bodies`: [{`body`, `name`, `faces`, `area` (mm²), `classes`: [{`class`, `faces`, `spline_faces`, `area`, `share` (0 to 1)}, … all seven in the order above], `triangles`: {class: [[x, y, z, x, y, z, x, y, z], …], one list per class}}], and `faces`, `area` and `classes` of all of them |

Areas are the faces' exact areas, the triangles those of the mesh Print Analysis makes. A body is analysed where Print Analysis analyses it (its first shown occurrence, else its first), so triangles are in design coordinates; a body picked by its faces counts those faces only. A body that is gone, a face that is not there or a body the kernel cannot type or mesh answers `{"error": ...}`; an unknown field is refused. It runs as a model job and stops between bodies when the job is cancelled. Results are kept by the body's shape, its placement, the mesh tolerance and the faces named (the print cache), so showing an analysis again computes nothing.

In the application: Inspect › Surface Type Analysis (app/COMMANDS.md "Surface Type Analysis"); Measure titles a face or edge by the same types (app/COMMANDS-3.md, "Measure's panel").
