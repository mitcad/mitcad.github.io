# Fillets at corners of arcs

`sketch.fillet` rounds a corner where a circular arc ends together with a line or with another circular arc, as it rounds two lines. The corner is the point where the two curves end:

- `a` and `b`: a line and an arc, or two arcs, that end together at one point. Curves that end together at both ends (a half disc's line and arc, the two arcs of a lens) name no one corner and are refused (`c1 and c2 end together at p3 and p4: pick the corner point to round`), as are curves that do not end together (`c1 and c2 do not end at one point: …`).
- `curves`: lines and arcs; every point where two of them end is a corner, as for lines (a whole profile of lines and arcs at once).
- `points`: each a point where exactly two lines or arcs of one kind end.

Two ends at the same place (within 0.01 mm) are one corner too when a `coincident` holds them together: point to point, or one end on the other curve (point-on-curve), as a Trim or an import leaves a corner. The two curves, or either end point, name it. Both ends stay, each then a point on its own curve, held together as before.

Of the circles of the radius tangent to both curves, the fillet is the one on the side where the two curves bound the corner (between the directions in which they leave it, as for two lines), nearest to the corner: inside an arc's circle where the corner is convex on the arc's side (a ring's outer corner), outside it where it is concave (a ring's inner corner). The fillet arc is tangent to both curves (`tangent`), both are trimmed back to the tangent points, and the corner stays as a point on both curves (`coincident` with each, its constraints and dimensions kept), as for lines. The arc keeps its centre point and its radius, with their constraints and dimensions; an arc length dimension of it and the midpoints on it, which measured the piece cut off, are removed. A length dimension of a line becomes the distance from its other end to the corner, as for lines. A sketch fully constrained before stays fully constrained with the radius dimension.

Several corners get one radius dimension and the other arcs Equal to the first, as for lines. Before anything changes, every corner must have a fillet that touches both curves ahead of the corner, and the corners on each curve must leave some of it (along an arc, its length); otherwise the refusal names the curve and the largest radius that fits, found by bisection (an arc's fillets do not take of it in proportion to the radius): `the fillet radius 14 mm does not fit on c5: its corners take 22.254033 mm of its 20 mm, the radius must be less than 13.333333 mm`, or, inside an arc's circle too small for the radius, `the fillet radius 3 mm does not fit on c3 at its corner with c6, the radius must be less than 2.5 mm`. Curves tangent where they end together make no corner (a slot's joins): `curves` leaves them out, `a` and `b` are refused (`c1 and c3 are tangent at p2: there is no corner to round`), as is such a point (`p2 is no corner: c1 and c3 are tangent there`). Circles, ellipses and splines are refused.

```json
{"cmd": "sketch.fillet", "sketch": "F1", "a": "c5", "b": "c2", "radius": 2}
{"cmd": "sketch.fillet", "sketch": "F1", "points": ["p3"], "radius": 2}
{"cmd": "sketch.fillet", "sketch": "F1", "curves": ["c5", "c2", "c6", "c3"], "radius": 2}
```

The application's Sketch Fillet takes arcs and such corner points.
