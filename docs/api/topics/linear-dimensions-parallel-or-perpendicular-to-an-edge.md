# Linear dimensions parallel or perpendicular to an edge

Part of [Annotations on drawing views](../topics/annotations-on-drawing-views.md). A linear dimension's `along` takes two more values, `parallel_to_edge` and `perpendicular_to_edge`, with a reference edge kept in the annotation as `reference`: a straight edge of the same view, picked whole (a `ViewPick` without `point`, `along`, `crossing`, `drawn` or `extreme`), that need not be one of its two picks. Its value is the distance between its two picks projected onto the edge's direction as the view shows it (`parallel_to_edge`) or onto the edge's normal in the view (`perpendicular_to_edge`); its dimension line runs that way and its extension lines square to it, as a horizontal one's run along the view's x. The edge is found again by its topological name on every draw, so the direction follows the model and the view's rotation (such a dimension has no `turn` of its own). A reference edge that is gone, curved or seen end on leaves the dimension broken in words ("its reference edge is not found: …", "the reference edge is not straight: …", "the reference edge is seen end on: …").

```json
{"cmd": "add_drawing_annotation", "drawing": "D1", "view": 1, "type": "linear",
 "picks": [[150, 165], [190, 140]], "along": "parallel_to_edge",
 "reference": {"body": "F2.b0", "edge": "E{F2:side(c5[c4,c6])|F2:end}"}, "at": [200, 180]}
{"cmd": "add_drawing_annotation", "drawing": "D1", "view": 1, "type": "linear",
 "picks": [[150, 165], [190, 140]], "along": "perpendicular_to_edge",
 "reference": [160, 152], "at": [200, 180]}
{"cmd": "edit_drawing_annotation", "drawing": "D1", "annotation": 4, "along": "perpendicular_to_edge"}
{"cmd": "edit_drawing_annotation", "drawing": "D1", "annotation": 4, "along": "parallel_to_edge",
 "reference": [160, 152]}
```

- `add_drawing_annotation`: `reference` is a pick or a sheet point `[x, y]` on the edge (found as `drawing_pick` with `"want": "line"` finds it). Refused in words: no straight edge at the point ("no straight edge there to set the direction: …"), a curved or end-on edge, an edge direction without `reference` ("a dimension parallel or perpendicular to an edge needs that edge: …"), `reference` with another direction ("only a dimension parallel or perpendicular to an edge keeps a reference edge"), and an ordinate along either ("an ordinate dimension measures along the view's x or y"). A baseline or chain series with them gives each of its dimensions the edge. On a view from an angle they are refused as horizontal and vertical ones are.
- `edit_drawing_annotation`: `along` set to `horizontal`, `vertical` or `aligned` drops the reference edge; switched between the two edge directions it keeps it; `reference` gives a new one. Re-attached to another type, the dimension drops it.
- `drawing_snap` of such an `add_drawing_annotation` (its placing preview) answers `along` and the `direction` it measures along, and the value it will write (`label`, `value`).
- The `drawing` query lists `along` and `reference` with the annotation's other fields. Files without them read as before; the reference edge follows occurrence paths, renamed bodies, copied sheets and designs as the picks do.

The application: app/COMMANDS.md.
