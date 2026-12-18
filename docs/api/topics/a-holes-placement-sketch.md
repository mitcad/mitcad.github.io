# A hole's placement sketch

GitHub mitcad/: several holes clicked on one face in one Hole, kept as a sketch that moves them later.

**Holes on every point of a sketch.** A [hole](../topics/feature-definitions.md#hole)'s `sketch_points` placement takes `"all": true`: `{"type": "sketch_points", "sketch": "F3", "all": true}`, without `points` (`points` listed with `all` are refused: `a hole on every point of its sketch lists no points of its own`). Its holes are at every point of the sketch that no curve uses, neither construction nor projected points, an axis's end or the sketch's origin point, in the order of their ids, as the sketch's definition has them at each evaluation: a point added to the sketch adds a hole, one deleted takes its hole away, a dimension changed moves its hole. The lines and points drawn to place the points (projected edges, construction lines and their ends) add none. A sketch without such points fails the hole: `the hole's sketch has no points for the holes`. Designs saved before have no `all` and read, rebuild and save as before; `points` is written only when it lists any. A thread's walls and the hole callout count the sketch's points.

**`add_feature` with `placement_sketch`.** A hole's `add_feature` takes the places of its holes, each as a hole's `at` placement takes one on a face, all on the same planar face of a body:

```json
{"cmd": "add_feature",
 "def": {"type": "hole", "diameter": 5, "extent": {"type": "through_all"},
         "placement": {"type": "face", "body": "F2.b0", "face": "F2:end(r{…})",
                       "points": [[12, 10, 20], [40, 25, 20]]}},
 "placement_sketch": [
   {"face": {"body": "F2.b0", "face": "F2:end(r{…})"},
    "edge1": {"body": "F2.b0", "edge": "E{…}"}, "offset1": 10,
    "edge2": {"body": "F2.b0", "edge": "E{…}"}, "offset2": 12},
   {"face": {"body": "F2.b0", "face": "F2:end(r{…})"},
    "edge1": {"body": "F2.b0", "edge": "E{…}"}, "offset1": "25 mm",
    "edge2": {"body": "F2.b0", "edge": "E{…}"}, "offset2": 40}]}
```

In one undo step, named as the hole's add, the model adds a sketch on that face (`plane: {"face", "body"}`, in the command's `component`) with a point where each place puts its hole (the `place_frame` origin), each place's lines projected into it once, linked (a body's edge by its name, a sketch line as it is, an origin or construction axis as a datum), and each point's two distances as driving `point_line_distance` dimensions to them (a number's size, an expression as it is); then the hole with its placement replaced by `{"type": "sketch_points", "sketch": <the sketch>, "all": true}`. The reply is `add_feature`'s with `sketch`, the sketch's uid. All or nothing: a place that does not resolve, a projection or dimension refused, or the hole refused leaves the design and its undo history as they were. Refused before anything is added: an empty list (`placement_sketch lists the places of the holes: one at least`), a place off a face of a body (`the holes of a placement sketch are placed on a face of a body`), places on two faces (`... are placed on one face`), another feature than a hole (`a placement sketch is a hole's: placement_sketch goes with a hole only`), and `uid`, `after`, `index` or `fit_faces` with it (both are added at the marker). The preview takes the field too and shows the definition as it is: the application gives the holes at the clicked points as a `face` placement, so the preview makes no sketch and Cancel leaves none.

The application's side: app/COMMANDS.md "Several holes by clicks on one face".
