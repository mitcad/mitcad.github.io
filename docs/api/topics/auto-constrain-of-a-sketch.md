# Auto Constrain of a sketch

`sketch.auto_constrain` makes a sketch that exists (an imported DXF, a sketch drawn without inference, one whose constraints were deleted) fully constrained in one edit: first the relations its geometry already has, then driving dimensions for the degrees of freedom still free. One undo step, `Auto Constrain <sketch>`.

| Command | Fields | Notes |
|---|---|---|
| `sketch.auto_constrain` | `sketch`; `entities` (optional: the curves and points to constrain, `c3`, `p4`; the whole sketch when left out); `relations` (default true), `dimensions` (default true; not both false); `length_tolerance` (mm, default 0.01), `angle_tolerance` (degrees, greater than 0 and less than 45, default 0.5) | the editing commands' fields, and `added` (how many of each constraint and dimension type, `{"coincident": 4, "horizontal": 2, "length": 2}`), `relations` (constraints added plus ends joined), `joined` (curve ends that became one point), `dof` (the sketch's degrees of freedom afterwards) and `summary` (`"8 constraints, 4 dimensions; the sketch is fully constrained"`, or `"…; 4 degrees of freedom left"`) |

```json
{"cmd": "sketch.auto_constrain", "sketch": "F1"}
{"cmd": "sketch.auto_constrain", "sketch": "F1", "entities": ["c3", "c4", "c5"], "dimensions": false, "length_tolerance": 0.05}
```

**Phase 1, relations** (`relations`), in this order, the stronger first:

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

Every candidate is tried on a copy of the sketch first and kept only when it takes a degree of freedom away, the redundant, conflicting and collapsed counts do not rise (nothing the others imply, not even in part), and the solve leaves every point and radius within the length tolerance of where it was when the command started. A refused candidate is skipped without a word. An angle relation found within the angle tolerance is thus kept only when it moves no point more than the length tolerance. Only what is not fully constrained is tried; with `entities`, a candidate may refer only to them (and their points), the origin and the axes.

**Phase 2, dimensions** (`dimensions`): driving dimensions with the values the geometry has (it does not move), each kept only when it takes a degree of freedom away:

1. Sizes: `length` of lines (profile lines first), `radius` of arcs, `diameter` of circles, `major_radius` and `minor_radius` of ellipses.
1. `angle` at a corner of two lines that are neither perpendicular nor parallel within the angle tolerance (its sides the corner's rays).
1. Positions, per connected part, the part nearest to the origin first: `horizontal_distance` and `vertical_distance` from the origin of the part's point nearest to the origin (`signed` where it is on the axis), the `angle` of its longest line that is neither level nor upright to the x axis, then the distances of any point of it still free.

Each value is placed beside its curve (a length on the outer side of its line, a radius beyond its arc, the positions in rows below and left of the geometry), moved on where it would lie on one placed before. The origin point and the axes are made when a relation or a dimension needs them, and taken away again when nothing came to use them.
