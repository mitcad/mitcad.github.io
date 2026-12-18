# Tangent dimensions to the far side

A tangent dimension can measure to a circle's or arc's far side, the side away from the other item, instead of its near side: from a line to the top of an arc above it. `side` takes `far` on each tangent dimension:

- `tangent_distance` (`circle`, `line`): `far` measures the centre's distance from the line plus the radius.
- `tangent_point_distance` (`circle`, `point`): `far` measures the point's distance from the centre plus the radius, for a point inside the circle or outside it; `near_far` is refused.
- `tangent_circle_distance` (`a`, `b`): `far` measures between the outer tangents, the distance of the centres plus both radii; `near_far` from `a`'s near side to `b`'s far side, the distance minus `a`'s radius plus `b`'s.

As with the near side the value must not be negative, the measurement is along the line through the centre (and the other centre, or the point, or the line's foot), and an arc counts as its whole circle: the far side of an arc is where its circle's far side is.

```json
{"cmd": "sketch.add_dimension", "sketch": "F1",
 "dimension": {"type": "tangent_distance", "circle": "c5", "line": "c1", "side": "far"},
 "value": 30}
{"cmd": "sketch.add_dimension", "sketch": "F1",
 "dimension": {"type": "tangent_circle_distance", "a": "c3", "b": "c5", "side": "far"},
 "driven": true}
```

The Sketch Dimension tool makes them from its right-click menu's **Tangent Far** (Sketch Dimension).
