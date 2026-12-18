# Signed point dimensions

A `horizontal_distance` or `vertical_distance` with `"signed": true` is the coordinate offset `b.x - a.x` (`b.y - a.y`) in sketch axes, which may be negative, instead of its size. Its sign says on which side of `a` the point `b` lies, so a point `p3` dimensioned from a centre `p1` with

```json
{"cmd": "sketch.add_dimension", "sketch": "F1", "value": "r * cos(angle)",
 "dimension": {"type": "horizontal_distance", "a": "p1", "b": "p3", "signed": true}}
{"cmd": "sketch.add_dimension", "sketch": "F1", "value": "r * sin(angle)",
 "dimension": {"type": "vertical_distance", "a": "p1", "b": "p3", "signed": true}}
```

follows the parameter `angle` through all four quadrants: a value that changes sign moves `p3` to the other side of `p1`, where an unsigned dimension would refuse it. To dimension a point from the sketch origin, use a fixed point at [0, 0] (`sketch.add_point` with `"fixed": true`) as `a`.

- Without `signed` (default false; sketches stored before, every import), the dimensions are as before: the size `|b.x - a.x|`, never negative (a negative value is an error of the sketch, `d4 must not be negative`), on the side where `b` is when the sketch is solved.
- Its value may be any finite number; a driven one measures the signed offset (its reference parameter and the `measured` field in the `sketch` query), as does a driving one added without a value.
- The `sketch` query and saved files give `"signed": true` only on a signed dimension, so files without signed dimensions are unchanged.
- Solver: `HorizontalDistance { signed: true }` keeps side 1 and holds `dx - d`.

`sketch.set_signed` switches an existing horizontal or vertical distance between signed and unsigned, one undo step `Change Dimension in Sketch1`, keeping the point where it is:

```json
{"cmd": "sketch.set_signed", "sketch": "F1", "dimension": "k4", "signed": true}
```

- Where `b` lies on the positive side of `a` (or level with it), the value stays as it is. Where it lies on the negative side, a driving value is negated: a value without parameters as a number (30 becomes -30), an expression as `-(…)` (`r * 0.6` becomes `-(r * 0.6)`; one that is `-(…)` already loses it instead, so switching back and forth does not nest), and a dimension that uses another parameter by name gets an expression of its own (`w` becomes `-w`).
- A driven dimension only measures the other way.
- Other dimension types are refused (`dimension k3 is a length, not a horizontal or vertical distance`); switching to what it is already changes nothing.
