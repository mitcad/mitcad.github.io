# Draft analysis

A draft check before molding: each face of bodies colored by its draft from the pull direction of a mold, the angle between the face's outward normal `n` and the plane square to the pull: `asin(n · pull)`. It is an analysis only: no body, feature or export changes.

| Class | Draft | Means |
|---|---|---|
| `positive` | `angle` or more towards the pull (`n · pull ≥ sin(angle)`) | releases when the mold half is pulled along the pull |
| `under` | less than `angle` either way | needs more draft |
| `negative` | `angle` or more against the pull | releases only when pulled the opposite way (the other mold half) |

A face exactly at the angle has enough; with `angle` 0 nothing is `under` and a face square to the pull is `positive`. Curved faces are classed where they are steep, triangle by triangle, not as a whole. A face hidden by another part of the body along the pull (an undercut) is not looked for.

A draft analysis is kept in the document as an [analysis](../topics/analyses.md) with `"type": "draft"` (default name `Draft1`, `Draft2`, …):

```json
{"type": "draft", "bodies": ["F2.b0"], "pull": {"body": "F2.b0", "face": "F2:end_a"},
 "occurrence": "O1", "flip": false, "angle": 1}
```

| Field | Value |
|---|---|
| `bodies` | body uids, at least one |
| `pull` | the pull direction: a plane's normal (an origin or construction plane, a planar face, a fixed plane) or a line's direction (an origin or construction axis, a straight edge, a sketch line, a fixed axis) as a [reference](../topics/references-to-geometry.md); `null` (the default): the design's +Z. A face or edge follows the model by its topological name (found again after a sketch change renames it, as features' references are), and the direction is taken where the reference is at the marker |
| `occurrence` | the pull reference's occurrence, a path from the root (`"O1/O3"`), as a section's `occurrence`: a component's face, edge or datum is moved through it into design coordinates; left out for the root, or inferred when the component is placed once. Assembly moves rewrite it as a section's |
| `flip` | the pull reversed (default false; written only when true) |
| `angle` | the least draft a face needs, degrees, from 0 to less than 90 (default 1) |
| `refinement` | how finely the bodies are meshed, as an export's: `"low"` (0.1 mm, 30 degrees), `"medium"` (0.03 mm, 15 degrees; the default, not written, and what an analysis of an older design has), `"high"` (0.01 mm, 8 degrees), or `{"deviation", "angle"}`: the largest distance between a triangle and the surface (mm, 0.0001 to 100) and the largest angle between neighboring triangles (radians, 0.5 to 90 degrees); the one left out is medium's. An export's `max_edge` and `face_triangles` are refused |

Other fields are refused, in commands and in design files. `add_analysis` and `edit_analysis` refuse an angle or a refinement out of range, no body, a body that is not there at the marker, and a pull reference that is neither a plane nor a line there (an origin point, a curved face, a circular edge). The `analyses` query gives each draft analysis its file form with `pull_direction` (the unit pull, flipped when it says so, in design coordinates at the marker) or `error` (why a body or the pull reference is not there, in words: "the pull direction: …"; the analysis stays and the application shows it red with the reason). A design turned by Reorient keeps its pull with the bodies: the design's +Z, an origin datum or a fixed plane or axis becomes the one the turn takes it to.

| Query | Fields | Result |
|---|---|---|
| `draft_analysis` | `bodies` (all at the marker when empty or left out), `pull`, `occurrence`, `flip`, `angle` (1), `refinement` (`"medium"`) as above, `deviation` (mm; replaces the refinement's surface deviation), `triangles` (true; false: the areas only) | `pull` (unit, design coordinates), `angle`, `bodies`: [{`body`, `name`, `area`, `positive_area`, `under_area`, `negative_area` (mm²), `positive_share`, `under_share`, `negative_share` (0 to 1), `triangles`: {`positive`, `under`, `negative`: [[x, y, z, x, y, z, x, y, z], …]}, `triangle_faces`: {`positive`, `under`, `negative`: [the face each triangle lies on, by its place among the body's faces, …]}, `mesh` (true for a mesh body, whose one face has every triangle; else left out)}], and `area`, the three areas and the three shares of all of them |

A body is analysed where Print Analysis analyses it (its first shown occurrence, else its first; a mirroring placement keeps its triangles facing out), so triangles are in design coordinates. A body that is gone, a pull reference that cannot be found or a mesh the kernel cannot make answers `{"error": ...}`; an angle or a refinement out of range or an unknown field is refused. It runs as a model job ([Long live queries as model jobs](../topics/long-live-queries-as-model-jobs.md)) and stops when the job is cancelled. Results are kept by the body's shape, its placement, the mesh tolerance, the pull and the angle (the print cache), so showing an analysis again computes nothing. `model_render`'s `draft` overlay (docs/mcp.md) draws the `under` class and reports the other two in numbers (`positive_area`, `negative_area`).

In the application: Inspect › Draft Analysis (app/COMMANDS.md "Draft Analysis").
