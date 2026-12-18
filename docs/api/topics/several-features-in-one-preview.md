# Several features in one preview

A `preview` of `add_feature` takes `more` (GitHub mitcad/the application's Fillet and Chamfer on the edges of several bodies, a feature for each body): further definitions added after `def` in the same copy of the document, each as its own `add_feature` would add it (into `component` when given, the active component otherwise), and computed together, so that the report's `bodies` mark every body the batch changes and `preview_body_shape` gives each of them. Nothing is committed; OK adds them as `add_feature` commands of their own, merged into one undo step (`merge_undo`).

```json
{"cmd": "add_feature", "def": {"type": "fillet", "body": "F1.b0", "edges": ["E{F1:side1|F1:top}"], "radius": 2},
 "more": [{"type": "fillet", "body": "F2.b0", "edges": ["E{F2:side1|F2:top}"], "radius": 2}]}
```

- The report is `def`'s (`uid`, `name`), with the `warnings`, `infos` and `remarks` of every feature of the batch, and its `status` and `error` those of the first feature that does not compute. That feature's index is `failed_definition`: 0 for `def`, 1 for the first of `more`; left out when all of them compute. The application names the body of that feature in its message (`Body2: …`).
- `more` with `fit_faces` or `auto_operation` is refused; an empty `more` is the plain preview.
