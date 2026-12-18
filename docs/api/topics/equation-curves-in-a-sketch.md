# Equation curves in a sketch

An equation curve is a curve given by formulas in the design's expression language with its parameters: an explicit `y = f(x)`, a parametric `x(t), y(t)` or a polar `r(t)` over a range. It is drawn as a fit point spline (`fitted_spline`) through points the formulas place; the sketch keeps the formulas beside the spline, in its `equations`, and places the points again from them whenever a parameter they use changes.

| command | fields | result |
|---|---|---|
| `sketch.equation_curve` | `sketch`; `mode` (`explicit`, the default, `parametric` or `polar`); the mode's formulas as texts: `y` (explicit, of `x`), `x` and `y` (parametric, of `t`), `r` (polar, of the angle `t`); `start`, `end` (the range: an expression, or a number as commands give values: an explicit curve's `x` in mm, a polar curve's angle in radians, a parametric curve's `t` plain); `tolerance` (mm, 0.01 when left out, from 0.000001 to 10); `construction` (false); `variable_unit` (`none`, the default, `length` or `angle`: [a variable with a unit](../topics/equation-curves-in-a-sketch.md#equation-curve-variables-with-a-unit)) | the editing commands' fields, `made` (the curve), `curve`, `points` (its points in order), `point_count`, `closed`, `deviation` (the largest distance of the spline from the formulas found, mm), `capped` (the points reached the most a curve takes with the deviation still above the tolerance) |
| `sketch.edit_equation_curve` | `sketch`, `curve`; any of `mode`, `x`, `y`, `r`, `start`, `end`, `tolerance`, `construction`, `variable_unit` (each left out stays as it is; the formulas a new mode does not use are dropped) | as `sketch.equation_curve`'s, without `made` |

One undo step each: `Add Equation Curve to <sketch>` and `Edit Equation Curve in <sketch>`; the work steps' kinds are `equation_curve` and `edit_equation_curve` (the edit's step names the curve as `changed`).

```json
{"cmd": "sketch.equation_curve", "sketch": "F1", "mode": "parametric",
 "x": "r*(cos(t)+t*sin(t))", "y": "r*(sin(t)-t*cos(t))", "start": 0, "end": 2}
{"cmd": "sketch.equation_curve", "sketch": "F1", "mode": "polar",
 "r": "a + b*t", "start": "0 deg", "end": "720 deg"}
{"cmd": "sketch.edit_equation_curve", "sketch": "F1", "curve": "c9", "y": "x^2/10"}
```

- **The formulas.** The variable is `x` for an explicit curve and `t` otherwise; inside the formulas it hides a parameter of the same name. It is a plain number: an explicit curve's `x` in the design's length unit, a parametric curve's `t` as it is, a polar curve's `t` in radians, and a plain number given to `sin`, `cos` or `tan` is in radians there, so that `x^2/20` and `r*(cos(t)+t*sin(t))` read as on paper. Parameters keep their units: a formula gives a length, or a plain number in the design's length unit (`x^2/20` at `x` = 10 is 5 mm in a millimetre design). A polar curve's point is `(r cos t, r sin t)`.
- **The range.** `start` and `end` are kept as expressions: an explicit curve's in the design's length unit (a bare number is one; a number given to the command, mm, is kept as `-10 mm`), a polar curve's in the design's angle unit (`720 deg`), a parametric curve's plain (`2*PI`; an angle is read in radians). They may use parameters.
- **The points.** Evenly spaced values of the variable over the range; as many as keep the spline within the tolerance of the formulas, checked a quarter, half and three quarters of the way between the points (to four fifths of the tolerance, so that it holds between those places too), at least 8 and at most 200 (a spline through more takes the solver too long). A curve that reaches 200 points still farther away is made with a warning naming the deviation reached. A curve that ends where it starts (within the tolerance) is closed: its point at the end is the one at the start, listed once, and the spline is smooth (C2) there.
- **Fixed, and following the parameters.** The curve's points are fixed for the solver, so a drag never bends it; other curves may share them (a line from the curve's end). Before every solve, the sketch's evaluation and every sketch edit place the points again from the formulas with the parameters as they are, the same number of them, so a changed parameter moves the curve and what is joined to it at the next recompute; an edit of the curve places as many as its tolerance needs. A curve whose formulas fail after a change (a parameter deleted, a value without a finite result) keeps its last shape with the warning `an equation curve keeps its last shape: …`; one that deviates more than its tolerance with its points warns to edit it; a profile curve that comes to cross itself warns.
- **Kept joined across an edit.** `sketch.edit_equation_curve` keeps the start point's id, and an open curve's end point's, so geometry joined there stays joined; points it no longer needs are deleted with the constraints on them, unless another curve uses them (they then stay, no longer fixed).
- **No longer an equation curve.** A curve that stops being a fit point spline with its points (deleted, trimmed, broken, Insert Point) loses its formulas and stays the geometry it is. Insert Point is not offered on an equation curve in the application. A copy of one (Copy and Paste, Move/Copy with Create Copy, a pattern's or a mirror's copy) is an ordinary fit point spline; a Move of the curve itself is undone by the next solve, which puts its points where the formulas do.
- **Renamed parameters.** A parameter renamed is renamed in the formulas and the range too, in the undo step of the rename. The variable is never renamed inside its formulas.
- **Refused in words:** a formula that does not read (`the formula y does not read: …`) or names an unknown parameter (the expression's own message, `k is not a parameter`), a formula the mode lacks or one it does not have, a value that is not finite inside the range (`the formula y cannot be evaluated at x = -1: …`), a formula that gives a value with other units than a length, an empty or reversed range, the same point twice in a row, a tolerance out of its range, and a profile curve that crosses itself (`make it construction geometry, or change its range or formulas`; a construction curve that crosses itself is made with a warning).
- **The definition.** The sketch's `equations` list, each `{"curve": "c9", "mode": "parametric", "x": "…", "y": "…", "start": "0", "end": "2", "tolerance": 0.01}` (the formulas the mode does not use left out); the curve is its `fitted_spline` entity, whose points are fixed. A record that names no fit point spline, or a curve twice, is refused.
- **The `sketch` query** lists them as `equations`, each record with `point_count` and `variable` (`x` or `t`).
- **Edit Formula** (`formula_help`, see [Formula assistance](../topics/formula-assistance.md)): with `variable` (`x`, `t`) the formula is an equation curve's: the variable's tokens are `local`, not `unknown`, and `result` is the formula's value at `variable_value` (1 when left out) evaluated as the curve evaluates it, in mm.
- **The `.solidcraft` import** keeps SolidCraft's equation curves (format 44) as these: `explicit` without `x`, `parametric` with it, closed on a periodic spline, the parameters by their MitCad names; one whose variable takes its range's unit (`variable_unit` `range`) keeps its formulas with that unit ([below](../topics/equation-curves-in-a-sketch.md#equation-curve-variables-with-a-unit)).

Classes: both commands are the model's own.

## Equation curve variables with a unit

An equation curve's variable may carry a unit: `variable_unit` is `none` (a plain number as above, the default and what a record leaves out), `length` or `angle`.

| mode | `none` | `length` | `angle` |
|---|---|---|---|
| explicit (`x`) | `x` a plain number in the design's length unit | `x` a length | refused |
| parametric (`t`) | `t` a plain number | `t` a length | `t` an angle |
| polar (`t`) | `t` a plain number in radians | refused | `t` an angle |

- **Inside the formulas** a length or angle variable is that quantity, so a formula reads with its units: `t^2 / (10 mm)` is a length when `t` is one (with a plain `t` it is the inverse of a length and refused), `20 mm + t / 5` adds two lengths, `cos(t)` of an angle needs no convention. A formula still gives a length, or a plain number in the design's length unit.
- **The range** of a length variable is read as lengths (a bare number in the design's length unit; a number given to a command, mm, kept as `-10 mm`), of an angle variable as angles (a bare number in the design's angle unit; a number given to a command, radians, kept as `90 deg`). An explicit curve's range is a length and a polar curve's an angle whatever the unit.
- **Refused in words:** `an explicit curve's variable x is a plain number or a length, not an angle` and `a polar curve's variable t is its angle: a plain number or an angle, not a length`. A value that cannot be evaluated names the variable with its unit (`the formula y cannot be evaluated at t = 0 mm: …`).
- **The definition** names `"variable_unit": "length"` (or `"angle"`) in the record; a plain variable's record has none, as before. The `sketch` query's `equations` give every record's `variable_unit` (`none` too).
- **`sketch.edit_equation_curve`** keeps the unit when `variable_unit` is left out; a unit given changes how the range kept and the formulas read.
- **Edit Formula** (`formula_help`): `variable_unit` (`length`, `angle`) makes `variable_value` a value in the design's length or angle unit and the variable that quantity.
- **The `.solidcraft` import**: a SolidCraft curve whose variable takes its range's unit (`variable_unit` `range`, format 46) gets the unit its range has (`length`, `angle`, else `none`), its formulas and range as the file writes them (solidcraft.md).
