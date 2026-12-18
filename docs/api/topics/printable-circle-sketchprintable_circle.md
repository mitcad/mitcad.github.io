# Printable Circle: sketch.printable_circle

`sketch.printable_circle` draws the profile of a hole printed lying down: a circle with a pointed cap, so that the hole's top needs no support.

```json
{"cmd": "sketch.printable_circle", "sketch": "F1", "center": [0, 0],
 "diameter": 12, "cap_angle": "120 deg"}
```

- Fields: `sketch`; `center`, a point input (an existing point `"p3"` is the centre; `[x, y]` makes one, its coordinates may be expressions); `diameter` (a value: a number in mm, a parameter's name or an expression); `cap_angle` (a value: a number in radians, a text with a unit such as `"120 deg"`, a parameter's name or an expression; 90 degrees when left out); `construction` (bool, default false: the outline is construction geometry; the axis is construction either way).
- It makes normal sketch entities that share their points: one major circular arc around the centre, counter-clockwise from the left tangent point round the bottom to the right one; two lines from the tip, each to one end of the arc; and a construction line from the centre to the tip. Constraints: each line `tangent` to the arc, the construction line `vertical` (the tip along the sketch's +Y). The tangent points of two tangents from one tip are always mirror images about the line through the centre and the tip, so the shape stays symmetric without a `symmetric` constraint, which would be redundant.
- Dimensions, both driving, each its own parameter (`Sketch1 diameter`, `Sketch1 cap angle`): the arc's `diameter`, and the `angle` between the two lines with `reverse_a` and `reverse_b` false, the interior angle at the tip. With the centre placed, the shape has 2 degrees of freedom left (its position), as a dimensioned circle has.
- Refused in words before anything is added: a diameter that is not more than 0 mm (`the diameter must be more than 0 mm, got 0 mm`) and a cap angle that is not more than 0° and less than 180° (`the cap angle must be more than 0° and less than 180°, got 180°`).
- Result: the sketch edit's answer; `made` the arc, then the line to the arc's end (the right one) and the line to its start (the left one); `dimensions` the diameter's, then the cap angle's. One undo step, `Add Printable Circle to Sketch1`.
