# Projected curves as construction geometry

`sketch.project` takes `construction` (default false): the new curves are construction geometry, guides that bound no profile, in the same edit (one undo step) as the projection. Project sends it when the sketch's Construction (X) mode is on.

```json
{"cmd": "sketch.project", "sketch": "F4", "source": {"sketch": "F1"}, "linked": true, "construction": true}
{"cmd": "sketch.project", "sketch": "F3", "source": "F2:top", "body": "F2.b0", "construction": true}
```

- Every source takes it: body edges, faces and vertices, curves and points of earlier sketches, a whole sketch, an Intersection Curve, and sections (`section`). Points stay points (no construction flag); a pick of a point alone gives a projected point as before.
- `linked` stays its own choice. A linked construction curve follows its source as any projected curve does and keeps its flag; Project Again (`sketch.project_again`) of a projection whose curves are all construction geometry makes its new curves construction geometry too.
- Curves already in the sketch keep their flag. The projection is joined to the projected geometry there as before, but a new curve is left out as the same as one already there only when both are of the same kind: a construction projection over a normal projected curve adds a construction curve beside it (sharing its end points), and a normal projection over a construction curve adds a normal one. The rule that no three curves of the outline's kind end at one point counts the curves of the new curves' kind.
