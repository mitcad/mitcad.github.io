# Point at Body Center of Mass

A `construction_point` may stand at the center of mass of one body: `{"type": "construction_point", "definition": {"type": "body_center", "body": {"body": "<body>"}}}`. It is found again on every recompute, so it follows upstream edits of the body and Moves before it. A body of another component is read through the point's `links`, as a face of another component is (geometric references): `"links": {"<body>": {"source": "<occurrence>"}}`, and the point follows that occurrence's placement. The point is a point like the others: `sketch.project` takes it (`{"datum": "<uid>"}`) and the planes and axes through points take it.

```json
{"type": "construction_point", "definition": {"type": "body_center", "body": {"body": "F1.b0"}}}
{"type": "construction_point", "definition": {"type": "body_center", "body": {"body": "F2.b0"}},
 "links": {"F2.b0": {"source": "O1"}}}
```

- `body` is a body reference; anything else is refused before the feature is added (`origin is not a solid body`, `Point1 (F4) is a construction point, not a solid body`); whether the body is a solid is known when the point is evaluated.
- When it is evaluated, a surface body, a mesh body or a body without volume makes the point fail: `a point at a body's center of mass needs a solid body; the body picked is a surface body` (`… a mesh body`, `… has no volume`). A body gone at the point's place in the timeline marks it failed as for the other point forms.
