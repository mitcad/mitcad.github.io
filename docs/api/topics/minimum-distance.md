# Minimum distance

The smallest distance between two selections, each one or more picks of bodies, faces, edges, vertices and components, with the two closest points, kept as an [analysis](../topics/analyses.md) that is measured again whenever the model changes; with a clearance, whether the selections come closer than it. It is an analysis only: no body, feature or export changes. Measure measures two picks once; a minimum distance keeps its selections, takes several picks a side and stands a component for its bodies.

A minimum distance is kept with `"type": "minimum_distance"` (default names `MinDistance1`, `MinDistance2`, …):

```json
{"type": "minimum_distance", "first": [{"body": "F2.b0"}, {"body": "F2.b0", "face": "F2:end_a"}],
 "second": [{"occurrence": "O1"}], "clearance": 6}
```

| Field | Value |
|---|---|
| `first`, `second` | each at least one pick, as the `measure` query's selections given as fields: `{"body"}` a body, `{"body", "face" \| "edge" \| "vertex"}` a face, edge or vertex of it, each with an optional `"occurrence"` (a path from the root, `"O1/O3"`, for a body of a component placed more than once); or `{"occurrence"}` alone, a component as placed there: every body in that occurrence and in the components inside it (`""` the root: every body of the design), without a [reference wing](../topics/wing-structure-ribs-and-spars-made-to-a-wing.md) where there is another body. Datums are refused. Faces, edges and vertices follow the model by their topological names |
| `clearance` | mm, greater than zero; left out (the default): no clearance checked |

Other fields are refused, in commands and in design files. `add_analysis` and `edit_analysis` refuse an empty selection, a datum, a face, edge or vertex without its body, a pick with neither a body nor an occurrence, a clearance of zero or less, a body that is not there at the marker, and an occurrence that does not exist or does not place its body. The `analyses` query gives each its file form, with `error` (in words: "body F6.b0 does not exist at the timeline marker") while a picked body or component is gone; the analysis stays, is measured again once the body comes back (an undo, the marker rolled forward), and the application shows it red with the reason. Assembly moves rewrite the picks' occurrence paths; Reorient keeps the picks as they are (names, not places).

| Query | Fields | Result |
|---|---|---|
| `minimum_distance` | `name` (a kept minimum distance), or `first`, `second` and `clearance` as above (a definition not kept: the application's panel before OK) | `distance` (mm, 0 where the selections touch or one lies inside the other), `points` ([the closest point on the first selection, the one on the second], design coordinates), `touching` (closer than 1e-6 mm), `inside`, `first` and `second` (the picks the points lie on: `pick`, the index of the selection's pick it comes from, its `body`, `face`, `edge`, `vertex`, `occurrence`, and the body's `name`), `pairs` (the pairs of picks), `measured` (the pairs measured); with a clearance `clearance` and `within_clearance` (true when the distance is less than the clearance) |

A pick paired with itself (a body in both selections) is left out; when nothing else is left the answer is `{"error": "the two selections are the same"}`. A body or component that is gone, a face, edge or vertex not found, or an occurrence that does not place its body answers `{"error": ...}`; a query with both a name and picks, with neither, a name that is no minimum distance, or a clearance of zero or less is refused. What a pair gave is kept, in memory only, by the picks as named, their bodies' shape versions and their placements (the key of the measurement objects), at most 1024 pairs, so a shown analysis asked again after a change elsewhere measures nothing.

The application's Inspect › Minimum Distance ("Minimum Distance") asks the query for its panel and for the shown analysis, and draws the line between the closest points with the distance.
