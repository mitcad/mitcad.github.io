# Minimum radius analysis

The smallest radius of curvature of faces: where the faces of bodies, or faces picked, bend most, and with a limit the faces that bend tighter than it, such as the inside corners a milling tool of that radius cannot reach. It is an analysis only: no body, feature or export changes.

A face's radius of curvature at a point is one over its largest principal curvature there (its magnitude: convex and concave alike); a face's smallest radius is that of the point where it bends most. A face that does not bend (a plane, a mesh body's facets) has no radius.

A minimum radius analysis is kept in the document as an [analysis](../topics/analyses.md) with `"type": "min_radius"` (default name `MinRadius1`, `MinRadius2`, …):

```json
{"type": "min_radius", "bodies": ["F2.b0"],
 "faces": [{"body": "F5.b0", "face": "F5:side0"}], "limit": 3}
```

| Field | Value |
|---|---|
| `bodies` | body uids whose every face is analysed (default none; always written) |
| `faces` | face references (`{"body", "face"}`) of any body, analysed besides `bodies`' faces; a face of a body in `bodies` adds nothing. Faces are named by their topological names, as a Point Cloud Deviation's |
| `limit` | mm, greater than 0: the faces whose smallest radius is under it are marked; left out: none is |

A body or a face is needed. Other fields are refused, in commands and in design files. `add_analysis` and `edit_analysis` refuse a limit of 0 or less, a reference that is not a face (`the XY plane is not a face of a body`), a body that is not there at the marker and a face its body does not have there. The `analyses` query gives each its file form with `error` when a body or a face is gone (the analysis stays and the application shows it red with the reason). Reorient and moves to other components change nothing in it: bodies and faces are kept by uid and name.

| Query | Fields | Result |
|---|---|---|
| `min_radius_analysis` | `bodies`, `faces` as above (every body at the marker but a [reference wing](../topics/wing-structure-ribs-and-spars-made-to-a-wing.md) when both are empty or left out), `limit` (mm; none when left out), `deviation` (mm, the marked faces' mesh; the 3MF export's 0.03 when left out), `triangles` (true; false: the numbers only) | `smallest` (mm, the smallest radius of all, null when no face bends), `at` (where it is, design coordinates), `body`, `body_name`, `face` (its face's name), `limit`, `under_count` and `under_area` (the faces under the limit, their exact area in mm²), `bodies`: [{`body`, `name`, `faces` (how many were analysed), `smallest`, `at`, `face`, `under_count`, `under_faces` (their names), `under_area`, `triangles`: the marked faces' triangles [[x, y, z, x, y, z, x, y, z], …]}] |

A radius equal to the limit is not under it. A body is analysed where Print Analysis analyses it (its first shown occurrence, else its first), so places and triangles are in design coordinates; the triangles are those of the body's mesh with their faces, made only when a face is under the limit. A body or face that is gone or a curvature the kernel cannot evaluate answers `{"error": ...}`; a limit of 0 or less, a reference that is not a face or an unknown field is refused. It runs as a model job and stops between bodies when the job is cancelled. Results are kept by the body's shape, its placement, the faces named and the limit (the print cache), so showing an analysis again computes nothing.

In the application: Inspect › Minimum Radius (app/COMMANDS.md "Minimum Radius").
