# Symmetry Check

Whether solid bodies are symmetric about a plane, face by face. For a point `p` of a face, its trimming boundary included, `d(p)` is the distance from `p`'s mirror image in the plane to the nearest point of the union of the same body's trimmed faces. A point matches when `d(p)` is at most the tolerance (a distance equal to the tolerance matches). Each face gets one class:

| Class | Means |
|---|---|
| `symmetric` | every point of the face matches |
| `asymmetric` | some points match and some do not |
| `unique` | no point matches |

A match may land on any face of the body, the face itself included, and on several faces: face ids and pairings play no part, so a face split in pieces is still covered across the split. A face touching or crossing the plane meets its own mirror image and is never `unique`. Each body is checked against its own faces only: other selected bodies never supply a match. It is an analysis only: no body, feature or export changes.

The classes are decided on the exact faces by the geometry kernel, never on a view mesh, so coarse and fine view tessellation give the same classes:

- whether a face has a matching point at all is the exact distance from its mirror image to the body's faces;
- a free-form mirror image (a B-spline or Bezier face, or a linear extrusion of such a curve: an extruded sketch's curved sides) matches as a whole when it lies on a body face of the same control net, its parameters exchanged or reversed;
- the part of the mirror image lying on faces of the body with the same surface (and, for planes, on a parallel plane within the tolerance) is found by the kernel's Boolean of coincident faces and matches;
- what is left is cut into parameter cells, each bounded by the control net of its patch: a cell matches as a whole when its whole net lies within the tolerance of one convex part of the body (a straight edge, a vertex, a convex planar face, a disk), or when its centre's distance plus the net's radius does; the centre of each cell is a sample, and a sample past the tolerance makes the face `asymmetric`.

A face neither certified `symmetric` nor found to have a point past the tolerance within the cell budget is a computation failure, said in words: the check never guesses. A tolerance finer than 0.0001 mm, or finer than twice the body's own largest edge or vertex tolerance (an imported part's accuracy), is refused in words, never raised silently.

A symmetry check is kept in the document as an [analysis](../topics/analyses.md) with `"type": "symmetry"` (default name `Symmetry1`, `Symmetry2`, …):

```json
{"type": "symmetry", "bodies": ["F2.b0"], "mode": "faces",
 "references": [{"body": "F2.b0", "face": "F2:end_a"}, {"body": "F2.b0", "face": "F2:end_b"}],
 "occurrences": ["O1", null], "tolerance": 0.01}
```

| Field | Value |
|---|---|
| `bodies` | solid body uids, at least one, each once; kept as given, so bodies made or shown later are not added |
| `mode` | how the infinite plane of symmetry is given (default `reference`): `reference`, one origin plane, construction plane or planar face (its own plane) or fixed plane; `faces`, two planar faces parallel within the model's angular precision (whatever the tolerance), their unit normals turned the same way and added, the plane through the middle of the faces' area centroids (exactly parallel faces: their mid-plane; coplanar faces: their common plane); `points`, two points (vertices, construction points, sketch points, fixed points), the plane through their middle square to the line joining them |
| `references` | the mode's [references](../topics/references-to-geometry.md): one, or two (both kept); they may lie outside the checked bodies and follow the model by their topological names |
| `occurrences` | each reference's occurrence, a path from the root (`"O1/O3"`) or `null`, as a section's `occurrence`; left out when none has one. Assembly moves rewrite them as a section's |
| `tolerance` | mm, at least 0.0001 and finite (default 0.01) |

Reversing the two faces or the two points, or a face's side, gives the same plane: the plane's normal is turned so that its largest coordinate is positive. Nonplanar or nonparallel faces and points at the same place (closer than 1e-6 mm) give no plane, in words. Other fields are refused, in commands and in design files. `add_analysis` and `edit_analysis` refuse no body, a body listed twice, a body that is not there or not a solid at the marker, the wrong number of references, a reference of the wrong kind, a plane that cannot be found and a tolerance out of range. The `analyses` query gives each symmetry check its file form with `plane` (`origin`, `normal`, design coordinates at the marker) or `error` (why a body or a reference is not there or the faces give no plane, in words: "the first face: …"; or why the kernel could not class a body's faces once the check has been computed): the analysis stays and the application shows it red with the reason, without its earlier colours, until an undo or an edit repairs it. A design turned by Reorient turns the references as Draft Analysis' pull.

| Query | Fields | Result |
|---|---|---|
| `symmetry_check` | `bodies` (every solid body at the marker but a [reference wing](../topics/wing-structure-ribs-and-spars-made-to-a-wing.md) when empty or left out), `mode`, `references`, `occurrences`, `tolerance` as above, `deviation` (mm; the 3MF export's 0.03 when left out), `triangles` (true; false: the faces and areas only) | `plane` {`origin`, `normal`}, `tolerance`, `bodies`: [{`body`, `name`, `faces`: [{`face` (its name, or null), `class`, `area`}], `area`, `symmetric_area`, `asymmetric_area`, `unique_area` (mm²), `symmetric_share`, `asymmetric_share`, `unique_share` (0 to 1), `symmetric` (every face `symmetric`), `triangles`: {`symmetric`, `asymmetric`, `unique`: [[x, y, z, x, y, z, x, y, z], …]}}], and `area`, the three areas and shares of all the bodies together (weighted by their areas) and `symmetric` (every body's) |

A body is checked where Print Analysis analyses it (its first shown occurrence, else its first), the plane moved into the body's own coordinates. A body that is gone, a reference that cannot be found, faces that give no plane or a computation that fails answer `{"error": ...}` (a body's failure starts with its name), with no result as current; a tolerance out of range, a deviation out of range or an unknown field is refused. Run inside a model job, the query stops when the job is cancelled. The classes are kept by the body's shape version, its placement, the plane and the tolerance (the print cache), the areas and triangles by the mesh tolerance too, so showing an analysis again computes nothing.

In the application: Inspect › Symmetry Check (app/COMMANDS.md "Symmetry Check").
