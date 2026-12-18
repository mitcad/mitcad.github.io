# Constraints a drawing tool adds automatically

The sketch tools add the constraints the geometry they have just drawn already satisfies: an end at a circle's quadrant is held on the circle and level or plumb with its centre, a line drawn level gets `horizontal`, a line ending where it touches a circle gets `tangent`. They add them with `sketch.add_constraint` and `"auto": true`, which adds the constraint only when that is safe:

- the others do not imply it, in full or in part: the redundant count does not rise. Unlike a plain `sketch.add_constraint`, no older constraint is removed in its favour (A constraint that replaces one it makes redundant), no Symmetry is fitted, and a `coincident` of two curve ends is refused instead of joining them into one point;
- the sketch still solves with it (no conflict);
- the solve moves no point and changes no radius by more than 1e-9 mm (`AUTO_CONSTRAINT_TOLERANCE`): the geometry stays as drawn.

Otherwise the command is refused and nothing changes; the message says why after `auto constraint k<n>: `: `redundant`, `conflict: <the solver's reason>` or `moves p3 by 1.000e-2 mm` (the point or curve that moved most). The tools skip such a constraint without a hint and log the reason. Accepted, the result is that of any `sketch.add_constraint` (`constraints`: the new id). Order matters for a tangent: a line end first held on a circle (`coincident`) is then tangent there, at the shared point; the tools add the end holds first.

Example: a circle of radius 10 about the origin and a line from (-20, 10) to (0, 10). `coincident` of the line's end with the circle, `vertical_points` of that end and the centre, and `tangent` of the circle and the line are added; a `horizontal` of the line is then refused as `redundant` (the end above the centre on the circle and the tangent make the line level), and so is the same tangent again. A `horizontal` of a line 0.01 mm off level is refused as `moves p… by 5.000e-3 mm`, where a plain `sketch.add_constraint` would level it.
