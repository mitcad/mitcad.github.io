# Midpoint lines and normal arcs

**Midpoint line.** `sketch.add_line` with `"mode": "midpoint"` takes the line's middle `center` and one end `end` (point inputs); the other end is as far on the other side of `center`. The middle is a sketch point (a new one, or the existing point given as `center`) held at the line's middle by a `midpoint` constraint, so the line stays symmetric about it when an end is dragged or dimensioned:

```json
{"cmd": "sketch.add_line", "sketch": "F1", "mode": "midpoint", "center": [0, 0], "end": [10, 5]}
```

**Normal arc.** `sketch.arc` with `"mode": "normal"` leaves the end point `from` of a line or a circular arc square to it (where `tangent` leaves along it), toward the side of the curve that `end` is on. Its centre lies on the line (a `coincident` of the centre point on the line, the infinite line), or, from an arc, on that arc's tangent at `from` (a construction line from the arc's centre to `from`, and a `tangent` of the new arc to it). The end may not lie straight across from `from` (the arc would be a line); from a spline or an ellipse the mode is refused.

```json
{"cmd": "sketch.arc", "sketch": "F1", "mode": "normal", "from": "p3", "end": [15, 5]}
```

An arc that sweeps 180 degrees or more ends behind the curve, on the other side than it leaves toward: `toward`, a position [x, y], gives the side it leaves toward instead of `end` (the Line tool passes its cursor's side). From `p3` at (10, 0) at the end of a line along +x, this arc leaves upward and sweeps 270 degrees round the centre (20, 0) to (20, -10):

```json
{"cmd": "sketch.arc", "sketch": "F1", "mode": "normal", "from": "p3", "end": [20, -10], "toward": [10, 5]}
```

The sketch Line tool draws both kinds of arc by a drag from a chain's end or from the end of a line or an arc, and the Midpoint Line tool draws the midpoint line ("The line tool's arcs and Midpoint Line").
