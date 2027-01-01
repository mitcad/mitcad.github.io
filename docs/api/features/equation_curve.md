# `equation_curve`

`equation_curve` makes a parametric 3D curve in the timeline without a sketch: three formulas `x(t)`, `y(t)` and `z(t)` of the design's parameters over a range of `t`, in a frame.

A feature definition of type `equation_curve` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › equation_curve](../topics/feature-definitions.md#equation_curve).

## Fields

The section below describes its fields.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "end": "n",
    "start": 0,
    "type": "equation_curve",
    "x": "r*cos(2*PI*t)",
    "y": "r*sin(2*PI*t)",
    "z": "p*if(t < 1, t/2 - sin(PI*t)/(2*PI), if(t > n - 1, n - 1 - ((n - t)/2 - sin(PI*(n - t))/(2*PI)), t - 1/2))"
  }
}
```

## In the reference

`equation_curve` makes a parametric 3D curve in the timeline without a sketch: three formulas `x(t)`, `y(t)` and `z(t)` of the design's parameters over a range of `t`, in a frame. It is named `EquationCurve1`, `EquationCurve2`, ... and is a [curve feature](../topics/curve-features.md): its curve is one piece `F5:curve1`, a path for Sweep and Pipe (`{"feature": "F5"}`), a Loft rail, an Intersection Curve input, and taken by construction planes and points along a path, Project and Intersect.

```json
{"type": "equation_curve",
 "x": "r*cos(2*PI*t)", "y": "r*sin(2*PI*t)",
 "z": "p*if(t < 1, t/2 - sin(PI*t)/(2*PI), if(t > n - 1, n - 1 - ((n - t)/2 - sin(PI*(n - t))/(2*PI)), t - 1/2))",
 "start": 0, "end": "n"}
```

(A helical spring with flat ends, `t` in turns: its pitch rises from 0 to `p` over the first turn and falls back to 0 over the last.)

| Field | Takes | Default |
|---|---|---|
| `x`, `y`, `z` | formulas of `t` and the parameters (a text; a number is kept as its text) | required |
| `start`, `end` | the range of `t`: expressions of the parameters, `end` beyond `start` | required |
| `variable_unit` | what `t` is: `none` (a plain number), `angle` or `length` | `none` (left out) |
| `frame` | a plane with its axes: an origin plane (`"xy"`), a construction plane or a Coordinate System (its uid), a planar face (`{"body", "face"}`) | the component's origin and axes (left out) |
| `tolerance` | how far the curve may be from its formulas, mm, from 1e-6 to 10 | 0.01 (left out) |
| `expression_units` | the default units the formulas and the range are read in instead of the design's, `{"length": "mm", "angle": "deg"}`: what a curve copied from another design keeps ([Equation curves in a sketch](../topics/sketch-commands.md#equation-curves-in-a-sketch), "Units of its own"); `edit_feature` with a definition without them reads the curve in the design's units | the design's (left out) |

- **Formulas** read as the Sketch tab's parametric equation curve's (sketch-geometry.md, "Equation curves in a sketch"): inside them `t` is a plain number, an angle or a length as `variable_unit` says, and hides a parameter of the same name; a plain number given to `sin`, `cos` or `tan` is in radians; each formula gives a length, or a plain number in the design's length unit. The range is read as `t` (a plain number, or a length or an angle in the design's units, as a value of those units would be; a plain `t`'s range in angle units is its value in radians).
- **The frame:** the formulas' x, y and z are along the frame's X and Y and its normal (Z = X × Y), from its origin: a Coordinate System's own frame, an origin or construction plane's, a planar face's plane. Left out, the component's origin and axes.
- **The curve** is a cubic B-spline through points the formulas place (chord length parameters and a knot at each inner point, as a 3D sketch's fit point spline). An open curve's ends run along the formulas' own tangents (their derivative there, the derivative of the spline the tangent times the total chord length), so the ends bend as the formulas do: a natural spline's straight ends would have no curvature, where a Pipe's frame along the curve is not defined. A closed curve is the 3D sketch's closed spline (periodic). The points follow the curve's shape: the range is cut into 16 spans, and each span whose spline is further from the formulas than four fifths of the tolerance (checked at a quarter, a half and three quarters of it, the nearest point of the span's spline) is cut again into 2 to 4, until every span is within it or the curve has 1000 points. A curve that ends where it starts (within the tolerance) is closed and smooth there. Its details tell how many points and how far from the formulas (`the curve runs through 96 points of its formulas, within 0.0021 mm of them`).
- **Following the parameters:** the parameters its formulas and range name are read, and the tables they look values up in, so a change of a parameter's value or of such a table makes the curve again, and the features after it. A renamed parameter is renamed in its formulas and range (not `t` in the formulas), in the rename's undo step. A parameter they name is not deleted (`delete_parameter` names the curve among its users), and a feature's own one stays as a user parameter when the feature is deleted. A renamed table or column they read is renamed in them too, and a table they read is not deleted.
- **Refused at once** (`add_feature`, `edit_feature`): a formula or a range end that is empty (`the curve needs the formula z`, `the curve needs the end of its range`) or does not read (`the formula y does not read: …`), a tolerance out of range, a `frame` that is not a plane.
- **Fails in words** at evaluation: a range that is empty or reversed (`the range of t is empty or reversed: its end (1) must be greater than its start (5)`), a range end with units when `t` is a plain number, a formula that gives no length (`the formula z gives no length at t = 0.5 (its value has the units angle): it is to give a length, or a plain number in the design's length unit`), none that is finite, or names what is no parameter (`the formula y cannot be evaluated at t = 0: q is not a parameter`), and a curve that stands still (`the formulas give the same point at t = 0 and t = 0.0625: …`).
- **Warnings:** a curve that crosses or touches itself (its points and the formulas' points between them, pieces apart along the curve within the tolerance of each other) is made with `the curve crosses or touches itself: a sweep or pipe along it, or a loft through it, would cross itself there and is refused`, its place painted on hover; the features that refuse it are [below](../topics/feature-definitions.md#a-self-crossing-equation-curve-as-a-path-or-a-rail). A curve still further from its formulas than its tolerance at 1000 points says how far.
- It makes no body, has a light bulb as construction geometry, is listed in the Browser's Construction folder and by the `feature_curves` query, and its curve is made again rather than kept in the result store.

#### A self-crossing equation curve as a path or a rail

A 3D Equation Curve that crosses or touches itself is refused in words by a feature that cannot make a valid result along it, before the geometry kernel is asked; everywhere else it only warns.

- **Refused:** a Sweep's or a Pipe's `path` (`{"feature": "F5"}`): `the path crosses or touches itself, so the sweep along it would cross itself there; change the curve's formulas or range so that it does not` (`the pipe along it` for a Pipe); a Loft's rail: `a rail crosses or touches itself, so the loft through it would cross itself there; …`; a Loft's `centerline`: `the center line crosses or touches itself, so the loft along it would cross itself there; …`. The failure's place is a point midway between the two nearest points of the pieces that come together (painted on hover, docs/ui-conventions.md "What a message says"); the message names no feature, id or coordinates, the agents' detail names the curve and the point.
- **Only the warning:** the curve itself (made, with its warning painted at the same place) and every other use of it: a construction curve, an Intersection Curve, a construction plane or axis on it, a Sweep's guide rail.
- **How it is checked:** on the curve as the feature reads it (in its coordinates, moved by a link as it reads the curve): the spline's points at its distinct knots (the points the formulas placed) and midway between them, as one polyline, with pieces apart along it (more than twice the curve's tolerance) no further than the tolerance from each other, as the curve's own warning is checked. A Move's moved copy of it and a sketch curve projected from it are checked too ([next](../topics/feature-definitions.md#an-equation-curve-through-a-move-or-a-projection-and-a-pipes-near-pass)), and so is a Composite Curve's piece that comes from one.

#### An equation curve through a Move or a projection, and a Pipe's near pass

- **Where the curve comes from.** A piece of a Sweep's or a Pipe's `path`, a Loft's rail or `centerline` is checked as a 3D Equation Curve when it is made from one: the curve itself (`{"feature": "F5"}`); a Move's moved curve (`{"feature": "F7"}`, a Move whose `curves` list it, copy or not, a Move of a Move too: each moved piece from the piece of the curve it moves, in the order of `curves`); or a curve of a planar sketch made by a linked projection of either of them (`sketch.project` with `{"feature": …}`, the path `{"sketch": …, "curves": [...]}`), also one a 3D sketch keeps in its planar records after `sketch3d.convert` (the path `{"spatial_sketch": …}`). A 3D sketch's own reference curve of the curve (`sketch3d.include`) is no path piece and is refused as such. Each piece is checked as the feature reads it (moved, projected) with the source curve's tolerance; any other piece is not checked.
- **Crossing:** a piece that crosses or touches itself is refused with the words above (`the path crosses or touches itself, so the pipe along it would cross itself there; …`), the place the crossing as the feature reads it (a Move's copy's crossing where the copy is; a curve that does not cross itself in space but does seen along the sketch's normal is refused through its projection).
- **Near pass (Pipe):** along the whole path (`extent` `full`), a piece that comes closer to itself than the section is wide, without crossing, is refused before the geometry kernel is asked: `the path comes within 1 mm of itself, closer than the pipe's section of 2 mm is wide, so the pipe would pass through itself there; make Section Size smaller than 1 mm or keep the parts of the curve further apart`. The width is the diameter of the circle inside the section (`size` for a circular section, less for a square or a triangular one: twice the largest wall a section takes), which the section holds however it turns about the path: two tubes overlap as soon as their center lines come closer than that. The places are the two nearest points (painted on hover); the agents' detail names the curve and the points. Along a part of the path (`partial`) only that part counts (sweeps-surfaces.md, the Pipe's near pass).
- **How it is checked**: the polyline through the spline's points at its distinct knots and three more in each span; two of its pieces count when the curve between them (both ways round a closed curve) leaves the ball of the width about the middle of their nearest points, that is, the curve went away and came back. A bend, however tight, never leaves that ball: a bend tighter than the section stays the Pipe's fold. Only certain passes count: closer than the width less twice the curve's tolerance. Along a part of the path (`partial`) only that part counts ([A pipe's near pass](../topics/feature-definitions.md#a-pipes-near-pass)).

The panels: app/COMMANDS.md.
