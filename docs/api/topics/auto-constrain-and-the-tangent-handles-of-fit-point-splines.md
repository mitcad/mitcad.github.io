# Auto Constrain and the tangent handles of fit point splines

- A handle held level or upright thus gets only its length, one with a length or held equal to another only its angle, and the two sides of a fit point count once. A second run adds nothing.
- Values are placed as for lines: a length beside the handle's middle on the side away from the geometry's middle, an angle on the bisector of the handle and the axis, moved on past those placed before.
- The trial check (both phases) also keeps every fit point spline's shape: 33 places along the curve as the command started (at fractions of its parameter span) must stay within the length tolerance plus the farthest its fit points moved, at the same fraction or as the nearest place of the new curve. A tangent's freedom moves no point, so the points and radii alone could not see it turn the curve.
- With `entities`, only the handles of the splines selected (and their fit points) are dimensioned. `relations` alone adds none.
- The result's `added` counts them as `handle_length` and `handle_angle`.
