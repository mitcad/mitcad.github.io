# Auto Constrain of a sketch

`sketch.auto_constrain` makes a sketch that exists (an imported DXF, a sketch drawn without inference, one whose constraints were deleted) fully constrained in one edit: first the relations its geometry already has, then driving dimensions for the degrees of freedom still free. One undo step, `Auto Constrain <sketch>`.

| Command | Fields | Notes |
|---|---|---|
| `sketch.auto_constrain` | `sketch`; `entities` (optional: the curves and points to constrain, `c3`, `p4`; the whole sketch when left out); `relations` (default true), `dimensions` (default true; not both false); `length_tolerance` (mm, greater than 0, default 0.01), `angle_tolerance` (degrees, greater than 0 and less than 45, default 0.5) | the editing commands' fields, and `added` (how many of each constraint and dimension type, `{"coincident": 4, "horizontal": 2, "length": 2}`), `relations` (constraints added plus ends joined), `joined` (curve ends that became one point), `dof` (the sketch's degrees of freedom afterwards) and `summary` (`"8 constraints, 4 dimensions; the sketch is fully constrained"`, or `"…; 4 degrees of freedom left"`) |

```json
{"cmd": "sketch.auto_constrain", "sketch": "F1"}
{"cmd": "sketch.auto_constrain", "sketch": "F1", "entities": ["c3", "c4", "c5"], "dimensions": false, "length_tolerance": 0.05}
```

Refused: `relations` and `dimensions` both false ("sketch.auto_constrain needs relations, dimensions or both"), a length tolerance not greater than zero, an angle tolerance not between zero and 45 degrees.

Every candidate of both phases is tried on a copy of the sketch first and kept only when it takes a degree of freedom away (the held tangents of phase 2 excepted: they are kept when they add none), the redundant, conflicting and collapsed counts do not rise (nothing the others imply, not even in part), the solve leaves every point and radius within the length tolerance of where it was when the command started, and every fit point spline keeps its shape (see [Fit point splines](../topics/auto-constrain-of-a-sketch.md#auto-constrain-and-fit-point-splines)). A refused candidate is skipped without a word. An angle relation found within the angle tolerance is thus kept only when it moves no point more than the length tolerance. Only what is not fully constrained is tried (a handle's tangent excepted: its fit point and spline can be fully constrained while it is free, so only the trial solve tells); with `entities`, a candidate may refer only to them (and their points), the origin and the axes.

## Phase 1, relations

With `relations`, in this order, the stronger first:

1. Curve ends (and lone points, a centre with an end) within the length tolerance of each other: two curve ends become one point, as `sketch.add_constraint` joins them; the others get a point-to-point `coincident`.
1. `midpoint`: a point at a line's middle.
1. `coincident` of a point on a curve (a line within its ends, a circle, an arc, an ellipse), away from the curve's ends.
1. `tangent` (with `at`) where a line and an arc, or two arcs, join with directions within the angle tolerance.
1. `equal` radii of circles and arcs (before the lines' directions: a slot's lines held level would imply them).
1. `horizontal` and `vertical` lines.
1. `collinear` lines; where both directions are held already, an end of one on the other.
1. `perpendicular` lines at a corner they share; `parallel` lines.
1. `equal` lengths of lines (not construction lines).
1. `concentric` circles and arcs.
1. `symmetric` pairs of points about a construction line, a centre line or a sketch axis.
1. A point at the origin (`coincident` with the origin point), on the x or y axis (`coincident` with the axis line).

## Phase 2, dimensions

With `dimensions`: driving dimensions with the values the geometry has (it does not move), each kept only when it takes a degree of freedom away (the held tangents of step 5 excepted), in this order:

1. Sizes: `length` of lines (profile lines first), `radius` of arcs, `diameter` of circles, `major_radius` and `minor_radius` of ellipses.
1. `angle` at a corner of two lines that are neither perpendicular nor parallel within the angle tolerance (its sides the corner's rays).
1. The tangent handles of fit point splines whose tangents the solve has free (see [Fit point splines](../topics/auto-constrain-of-a-sketch.md#auto-constrain-and-fit-point-splines)): `handle_length`, then `handle_angle`.
1. Positions, per connected part, the part nearest to the origin first: `horizontal_distance` and `vertical_distance` from the origin of the part's point nearest to the origin (`signed` where it is on the axis), the `angle` of its longest line that is neither level nor upright to the x axis, then the distances of any point of it still free.
1. The fit point tangents no handle relation frees: `handle_length` and `handle_angle`, tried together (see [Auto Constrain holds every fit point tangent](../topics/auto-constrain-of-a-sketch.md#auto-constrain-holds-every-fit-point-tangent)).

Each value is placed beside its curve (a length on the outer side of its line, a radius beyond its arc, the positions in rows below and left of the geometry), moved on where it would lie on one placed before. The origin point and the axes are made when a relation or a dimension needs them, and taken away again when nothing came to use them.

## Auto Constrain and fit point splines

- **Free tangents.** A fit point's tangent is free in the solve when an active handle constraint or a driving handle dimension names one of its handles ([Constraints and dimensions on Fit Point Spline handles](../topics/kinds-of-sketch-constraints.md#constraints-and-dimensions-on-fit-point-spline-handles)). Every other tangent, automatic or its own, the solve takes as given: it counts no freedom, while a handle drag can change it. Auto Constrain dimensions the free ones (below) and holds the others ([Auto Constrain holds every fit point tangent](../topics/auto-constrain-of-a-sketch.md#auto-constrain-holds-every-fit-point-tangent)).
- A handle held level or upright thus gets only its length, one with a length or held equal to another only its angle, and the two sides of a fit point count once. A second run adds nothing. With `entities`, only the handles of the splines selected (and their fit points) are dimensioned; `relations` alone adds none. The result's `added` counts them as `handle_length` and `handle_angle`.
- **Their values** (also those of the held tangents below) are placed as for lines: a length beside the handle's middle on the side away from the geometry's middle, an angle on the bisector of the handle and the axis, moved on past those placed before.
- **Shape.** The trial check of both phases keeps every fit point spline's shape: 33 places along the curve as the command started (at fractions of its parameter span) must stay within the length tolerance plus the farthest its fit points moved, at the same fraction or as the nearest place of the new curve. A tangent's freedom moves no point, so the points and radii alone could not see it turn the curve.

## Auto Constrain holds every fit point tangent

With `dimensions`, after the positions (phase 2, step 5), each tangent no handle relation frees, of a fit point spline in scope, gets on the handle after its fit point (before it at an open spline's end) a driving `handle_length` and a driving `handle_angle` to the x axis (the y axis for a handle level within the angle tolerance). The two are tried together: they free the tangent's two unknowns and take both again, so they are kept when the trial adds no freedom (the sketch's degrees of freedom may stay as they are, also at 0, so this step runs also on a fully constrained sketch), no redundancy or conflict, and keeps every point and every fit point spline's shape within the length tolerance.

- An open spline's end that a `tangent` constraint holds tries the `handle_length` alone first (the tangency holds the direction), then the two; an end a `smooth` constraint holds gets none.
- Equation curves and splines whose shape is not the sketch's to change (projected, derived, a block instance's) get none. `relations` alone adds none; with `entities`, only the selected splines get them.
- A second run adds nothing: every tangent is then freed and held.
- The result's `added` counts them as `handle_length` and `handle_angle`.
- A handle whose length and direction the new dimensions hold does not move when dragged: its `drag` in the `sketch` query is `fixed` and `sketch.set_spline_tangent` refuses it in words ("Tangent handles of fit point splines" in sketch-geometry.md).
