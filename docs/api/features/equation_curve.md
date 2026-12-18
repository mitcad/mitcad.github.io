# `equation_curve`

GitHub mitcad/: a parametric 3D curve in the timeline without a sketch.

A feature definition of type `equation_curve` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [3D Equation Curve](../topics/3d-equation-curve.md).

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

GitHub mitcad/: a parametric 3D curve in the timeline without a sketch. `equation_curve` makes a curve of three formulas `x(t)`, `y(t)` and `z(t)` of the design's parameters over a range of `t`, in a frame. It is named `EquationCurve1`, `EquationCurve2`, ... and is a feature curve as a Helix Curve is (the "Curve tools" section): its curve is one piece `F5:curve1`, a path for Sweep and Pipe (`{"feature": "F5"}`), a Loft rail, an Intersection Curve input, and taken by construction planes and points along a path, Project and Intersect.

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

- **Formulas** read as the Sketch tab's parametric Equation Curve's ("Equation curves in a sketch"): inside them `t` is a plain number, an angle or a length as `variable_unit` says, and hides a parameter of the same name; a plain number given to `sin`, `cos` or `tan` is in radians; each formula gives a length, or a plain number in the design's length unit. The range is read as `t` (a plain number, or a length or an angle in the design's units, as a value of those units would be; a plain `t`'s range in angle units is its value in radians).
- **The frame:** the formulas' x, y and z are along the frame's X and Y and its normal (Z = X × Y), from its origin: a Coordinate System's own frame, an origin or construction plane's, a planar face's plane. Left out, the component's origin and axes.
- **The curve** is a cubic B-spline through points the formulas place (chord length parameters and a knot at each inner point, as a 3D sketch's fit point spline). An open curve's ends run along the formulas' own tangents (their derivative there, the derivative of the spline the tangent times the total chord length), so the ends bend as the formulas do; a natural spline's straight ends have no curvature, where a Pipe's frame along the curve is not defined and its sweep failed. A closed curve is the 3D sketch's closed spline (periodic). The points follow the curve's shape: the range is cut into 16 spans, and each span whose spline is further from the formulas than four fifths of the tolerance (checked at a quarter, a half and three quarters of it, the nearest point of the span's spline) is cut again into 2 to 4, until every span is within it or the curve has 1000 points. A curve that ends where it starts (within the tolerance) is closed and smooth there. Its details tell how many points and how far from the formulas (`the curve runs through 96 points of its formulas, within 0.0021 mm of them`).
- **Following the parameters:** the parameters its formulas and range name are read, so a change of one makes the curve again, and the features after it. A renamed parameter is renamed in its formulas and range (not `t` in the formulas), in the rename's undo step. A parameter they name is not deleted (`delete_parameter` names the curve among its users).
- **Refused at once** (`add_feature`, `edit_feature`): a formula or a range end that is empty (`the curve needs the formula z`, `the curve needs the end of its range`) or does not read (`the formula y does not read: …`), a tolerance out of range, a `frame` that is not a plane.
- **Fails in words** at evaluation: a range that is empty or reversed (`the range of t is empty or reversed: its end (1) must be greater than its start (5)`), a range end with units when `t` is a plain number, a formula that gives no length (`the formula z gives no length at t = 0.5 (its value has the units angle): it is to give a length, or a plain number in the design's length unit`), none that is finite, or names what is no parameter (`the formula y cannot be evaluated at t = 0: q is not a parameter`), and a curve that stands still (`the formulas give the same point at t = 0 and t = 0.0625: …`).
- **Warnings:** a curve that crosses or touches itself (its points and the formulas' points between them, pieces apart along the curve within the tolerance of each other) is made with `the curve crosses or touches itself: a sweep or pipe along it, or a loft through it, would cross itself there and is refused`, its place painted on hover; a construction curve or an Intersection Curve may cross itself, while a Sweep or Pipe along it or a Loft through it refuses it ([below](../topics/a-self-crossing-3d-equation-curve-refused-as-a-path-or-a-rail.md)). A curve still further from its formulas than its tolerance at 1000 points says how far.
- It makes no body, has a light bulb as construction geometry, is listed in the Browser's Construction folder and by the `feature_curves` query, and its curve is made again rather than kept in the result store.
