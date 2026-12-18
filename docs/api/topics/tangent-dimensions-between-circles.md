# Tangent dimensions between circles

A sketch dimension can measure from a circle's or arc's tangent side instead of its centre: the gap between two circles, or from one circle's side to a point. Each is the nearest gap, measured along the line through the centres; its value is a length that must not be negative.

- `tangent_circle_distance` (`a`, `b`: circles or arcs, two different ones; optional `side`): with `side` `outside` (the default, not written) the gap between two circles outside each other, the distance of their centres minus both radii; with `inside`, one within the other, the gap between the inner circle's far side and the outer circle: the larger radius minus the smaller one minus the distance of the centres. Which one is the outer is taken from the radii when the dimension is added; `a` and `b` may come in either order.
- `tangent_point_distance` (`circle`: a circle or arc, `point`; optional `side`): with `outside` (the default) the point's distance from the centre minus the radius, for a point outside the circle; with `inside` the radius minus that distance. The point may be another circle's centre: the distance from one circle's tangent side to the other's centre.
- From a circle's side to a line stays `tangent_distance`; between centres, the usual `distance` and `point_line_distance` of the centre points.

```json
{"cmd": "sketch.add_dimension", "sketch": "F1",
 "dimension": {"type": "tangent_circle_distance", "a": "c3", "b": "c5"}, "value": 12}
{"cmd": "sketch.add_dimension", "sketch": "F1",
 "dimension": {"type": "tangent_point_distance", "circle": "c3", "point": "p4", "side": "inside"},
 "driven": true}
```

The Sketch Dimension tool makes them from its right-click menu: Center or Tangent for each circle or arc picked, and Driving or Driven for the dimension (Sketch Dimension).
