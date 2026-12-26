# `sketch.scale`

Scales the whole sketch, or selected points, curves and texts (Sketch Scale), once by a factor about a point. With entities: the constraints among them stay, what ties them to the rest stays while it holds and is removed otherwise (counted in notes); nothing else moves.

A command of [Sketch commands › Scaling a sketch](../topics/sketch-commands.md#scaling-a-sketch). Run as `{"cmd": "sketch.scale", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing_sketch` | object | mm |  | yes, or `sketch` | In place of sketch: a sketch under a drawing view, which the command edits as it edits a design sketch, in the sketch's own coordinates (true size, mm), changing nothing of the design; give either sketch or drawing_sketch, not both |
| `factor` | number |  |  | yes | The factor |
| `sketch` | string |  |  | yes, or `drawing_sketch` | The sketch (a planar sketch's uid); give either sketch or drawing_sketch, not both |
| `angle` | number | rad |  | no | Radians, counter-clockwise: also turns the scaled geometry about the centre in the same edit, its horizontal and vertical constraints turned as a rotation turns them (0 when left out) |
| `center` | string or array of number | mm |  | no | The centre; the sketch origin when left out: an existing point "p<n>", or [x, y] in mm (numbers: it is read once and cannot follow parameters) |
| `copy` | boolean |  | `false` | no | Scales copies; the selection stays |
| `dimensions` | one of `scale`, `keep` |  | `scale` | no | The driving lengths among them (dimensions, offset distances, pattern spacings): multiplied by the factor, or kept and the scaled geometry solved with them |
| `entities` | array of string |  |  | no | The points, curves and texts to scale (p<n>, c<n>, t<n>); the whole sketch when left out |

## Example

```json
{
  "center": "p1",
  "cmd": "sketch.scale",
  "factor": 2,
  "sketch": "F1"
}
```

```json
{
  "center": "p2",
  "cmd": "sketch.scale",
  "dimensions": "keep",
  "entities": [
    "c3",
    "c4",
    "t5"
  ],
  "factor": 1.5,
  "sketch": "F1"
}
```

```json
{
  "angle": 0.5235987755982988,
  "cmd": "sketch.scale",
  "entities": [
    "c3",
    "c4"
  ],
  "factor": 0.75,
  "sketch": "F1"
}
```

## Result

made (the copies, with copy).

## Refusals and errors

- `sketch.scale`: `sketch`, `factor` (a number greater than zero), `center` (a point id or [x, y] of numbers: a scale is made once, and a coordinate written as an expression is refused in words; the sketch origin when left out).
- Refused for a sketch with projected, intersected or linked geometry (it follows its source), and when one of those length values is another parameter or an expression of one (change that instead).
- A text in a frame takes its frame's rectangle with it; a text on a path is refused unless its curve is selected too.
- With `scale`, the values of the driving length dimensions (every kind but `angle`), of the offsets' distances and of the rectangular patterns' spacings among them are multiplied by the factor; one that is a parameter or an expression is refused in words ("a dimension of the selection takes its value from a parameter"), its id on the refusal's `[conflicts: …]` line so that the application paints it.
- With `keep`, they keep their values and the scaled geometry is solved with them, pulled toward where the scale put it while the geometry its ties to the rest refer to is held where it is; refused in words when they can't hold, or when they fix every size of the selection (a rectangle with its width and height kept), their ids on the `[conflicts: …]` line.
- An offset or a pattern the selection takes only in part is refused in words, its id on the `[conflicts: …]` line (what is left out would no longer follow it); a circular pattern's center counts as taken when it is `center`.
- Projected, intersected or linked geometry in the selection is refused (it follows its source); outside it, it does not block the scale.

## In the reference

`sketch.scale`: `sketch`, `factor` (a number greater than zero), `center` (a point id or [x, y] of numbers: a scale is made once, and a coordinate written as an expression is refused in words; the sketch origin when left out). It scales the whole sketch about `center`, one undo step `Scale <sketch>`:

```json
{"cmd": "sketch.scale", "sketch": "F1", "factor": 2.5}
```

- Every point of the sketch's own geometry moves away from or towards `center` by the factor; circles' radii and ellipses' minor radii, the texts' places, heights and line spacings (a QR code's module size) and the places of the dimensions' values scale with it. The sketch's origin point and axes stay where they are.
- The values of its driving length dimensions (every kind but `angle`), of its offsets' distances and of its rectangular patterns' spacings are multiplied by the factor, so that the sketch keeps its shape and its constraints. Angles stay.
- Refused for a sketch with projected, intersected or linked geometry (it follows its source), and when one of those length values is another parameter or an expression of one (change that instead).
- Result: as other edits; `made` (the copies, with `copy`).

**Scaling a selection (Sketch Scale).** `entities` (points, curves and texts of the sketch: `p3`, `c4`, `t5`) scales only them, with the points their curves use, about `center`; `dimensions` says what their driving lengths do: `scale` (default) or `keep`; `copy` (default false) scales their copies instead and leaves them where they are. The application's **Sketch Scale** sends it; one undo step `Scale <sketch>`:

```json
{"cmd": "sketch.scale", "sketch": "F1", "entities": ["c3", "c4", "t5"], "factor": 1.5, "center": "p2"}
{"cmd": "sketch.scale", "sketch": "F1", "entities": ["c3"], "factor": 2, "center": [10, 0], "dimensions": "keep", "copy": true}
```

- The points move by the factor about `center`; the selected circles' radii and ellipses' minor radii, the selected texts' heights and line spacings scale. A text in a frame takes its frame's rectangle with it; a text on a path is refused unless its curve is selected too. The sketch's origin point and axes in the selection stay where they are.
- **Inside the selection** (every curve and point a constraint or a dimension refers to scaled): the constraints are kept. With `scale`, the values of the driving length dimensions (every kind but `angle`), of the offsets' distances and of the rectangular patterns' spacings among them are multiplied by the factor; one that is a parameter or an expression is refused in words ("a dimension of the selection takes its value from a parameter"), its id on the refusal's `[conflicts: …]` line so that the application paints it. With `keep`, they keep their values and the scaled geometry is solved with them, pulled toward where the scale put it while the geometry its ties to the rest refer to is held where it is; refused in words when they can't hold, or when they fix every size of the selection (a rectangle with its width and height kept), their ids on the `[conflicts: …]` line.
- **Ties to the rest** (a constraint or a dimension between scaled and other geometry, or on a curve with a scaled point): kept when it still holds after the scale (a coincident at `center`, a parallel), removed otherwise; the result's `notes` count them ("Constraints that tied the scaled geometry to the rest were removed: 1", "Dimensions that …", "Constraints and dimensions that … were removed: 1 and 2") and `removed` lists them. Nothing outside the selection moves.
- An offset or a pattern the selection takes only in part is refused in words, its id on the `[conflicts: …]` line (what is left out would no longer follow it); a circular pattern's center counts as taken when it is `center`. Projected, intersected or linked geometry in the selection is refused (it follows its source); outside it, it does not block the scale.
- `copy`: the copies are scaled, with the constraints among them (no dimensions, as Move/Copy's Create Copy); `made` lists the copies of `entities` in their order, then of the texts.
- Without `entities` but with `keep`, `copy` or an `angle`, the selection is every point, curve and text of the sketch's own.

**Turning while scaling.** `angle` (radians, counter-clockwise, default 0) turns what Sketch Scale scales about the same `center`, in the same undo step: every point goes to `center + factor · turn(point − center)`. An angle of 0 is the scale alone.

```json
{"cmd": "sketch.scale", "sketch": "F1", "entities": ["c3", "c4", "c5", "c6", "c7"], "factor": 0.75, "angle": 0.5235987755982988}
```

- The directional constraints and dimensions inside the selection turn by Move/Copy's rotation rules ([Rotating sketch geometry](../topics/sketch-commands.md#rotating-sketch-geometry)), each said in the result's `notes`. Ties to the rest that do not hold after the turn are removed and counted as for a scale alone.
- `dimensions` works as without a turn: `scale` multiplies the driving lengths, `keep` solves the scaled and turned geometry with them.
- A text without a frame turns its angle with the turn; one in a frame takes its frame's turned direction. A rectangular pattern taken whole turns its directions; a fit point spline taken whole turns its own tangents.
- `copy`: the copies are scaled and turned; a turned copy leaves out the horizontal and vertical constraints of what it copies, as Move/Copy's Create Copy does.

**The first dimension scales the sketch.** `sketch.add_dimension` with `"scale_sketch": true` (default false; the application sends it while the preference *Scale the sketch to its first dimension* is on, its default) applies the first-dimension rule to a driving dimension: when the sketch was drawn out of proportion, its geometry is first scaled uniformly about the sketch origin by the dimension's value over what it measures, as `sketch.scale` does, so that the dimension holds; then the dimension is added as usual. Both are one undo step, `Add Dimension to <sketch>`.

- Only a length, distance, radius or diameter (every kind but `angle`), and only when the sketch has no other dimension, offset or rectangular pattern, no projected, intersected or linked geometry, and no fixed entity other than its origin point and axes (`sketch.axis`). Otherwise, and for a driven dimension, nothing is scaled, as without the flag.
- The constraints are kept; text heights scale too. The dimension's `text` place, given on the sketch as drawn, scales with it.
- Result: as other edits, and `scaled` (the factor) when the sketch was scaled. A value equal to what the geometry measures scales nothing; so a drawing tool's typed value, which draws its shape at that size, scales the sketch only where the shape was drawn at another size.

## Also described in

- [Point coordinates as expressions in 3D sketches](../topics/point-coordinates-as-expressions-in-3d-sketches.md)
