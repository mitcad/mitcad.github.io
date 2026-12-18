# Dragging an ellipse's rim

GitHub mitcad/: an ellipse whose centre and major point the constraints held, with its minor radius as the one degree of freedom left, did not change when its rim was dragged: a curve's drag pulled only its points, and the radius goal was a circle's alone.

`sketch.drag` takes a curve with `from` (the point of it that was grabbed) and `to` (where the pointer is):

```json
{"cmd": "sketch.drag", "sketch": "F4", "entity": "c3", "from": [-6.05, 30], "to": [-6.05, 35]}
```

- Any curve: its points move by `to` - `from`, as with `by`.
- An ellipse or an elliptical arc dragged alone: after that pull, where its grabbed point stays short of `to` because its centre or major point is held, the same command solves again with its radii: the point at the grabbed ellipse parameter goes to `to` along each axis, the minor radius by its own goal, the major radius by the major point along its axis, the centre held where it is. A radius a driving dimension or the constraints hold stays; a grab near the end of one axis leaves the other axis's radius as it is. The radii may cross: the curve stays an ellipse (see Ellipse axes). An elliptical arc's ends keep their ellipse parameters as far as the constraints allow, so its sweep stays; when the first pull left the ellipse itself in place, that pull is dropped so its free ends do not slide along it.
- No dimension or constraint is added; the drag is one undo step (`Drag in Sketch2`), as other drags.

Sketch mode sends `from` and `to` for an ellipse's or elliptical arc's rim; a circle's rim still sends `radius`, other curves `by`.
