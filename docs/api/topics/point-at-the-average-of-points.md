# Point at the Average of Points

A `construction_point` may stand at the average (the centroid) of two or more points: `{"type": "construction_point", "definition": {"type": "average", "points": [<point>, <point>, …]}}`. Each point is a point reference as the other definitions take one (geometric references): a vertex, a construction point, the origin point, a sketch point, a circular edge (its centre), a straight one (its middle) or a fixed point. The point is the mean of their positions, whatever their order, found again on every recompute, so it follows them as they move. Fewer than two points are refused ("a point at the average of points needs two or more points"), and a point listed twice is refused as for the other definitions.

```json
{"type": "construction_point", "definition": {"type": "average",
 "points": [{"sketch": "F1", "point": "p2"}, "origin", "F4"]}}
```

The `.solidcraft` import maps SolidCraft's point at the average of points (format 67) onto it; the Construct menu has no tool for it yet.
