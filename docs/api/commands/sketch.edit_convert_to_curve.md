# `sketch.edit_convert_to_curve`

Edit Convert to Curve: changes the settings of a linked conversion (the record k<n> of sketch.convert_to_curve with linked) and fits its splines again from their pieces, keeping their ids; each setting left out stays as stored. Also brings an out-of-date record back to current when the new fit succeeds. Refused in words, the sketch unchanged, when the fit misses the tolerance with the control points allowed or a setting is out of range. One undo step.

A command of [Sketch commands › Texts in exported files](../topics/sketch-commands.md#texts-in-exported-files). Run as `{"cmd": "sketch.edit_convert_to_curve", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `fit` | string |  |  | yes | The record (k<n>) |
| `sketch` | string |  |  | yes | The sketch (a planar sketch's uid) |
| `corner_angle` | number or null | ° |  | no | Keep Sharp Corners' angle in degrees, 0 to 180; null: the default 30 |
| `end` | one of `position`, `tangent` |  |  | no | The end condition at the path's end |
| `keep_corners` | boolean |  |  | no | Keep joins that turn by more than corner_angle sharp (open paths) |
| `max_control_points` | number or string |  |  | no | The most control points a spline may have, a whole number from 4 to 60, or "auto" (the pieces' need plus three) |
| `start` | one of `position`, `tangent` |  |  | no | The end condition at the path's start |
| `tolerance` | number or string | mm |  | no | How far the splines may be from their pieces, mm, or "auto" (5 % of the median piece length) |

## Example

```json
{
  "cmd": "sketch.edit_convert_to_curve",
  "fit": "k8",
  "sketch": "F1",
  "tolerance": 0.5
}
```

```json
{
  "cmd": "sketch.edit_convert_to_curve",
  "fit": "k8",
  "max_control_points": 20,
  "sketch": "F1",
  "tolerance": "auto"
}
```

## Result

fit, made (the splines), splines, tolerance, deviation (mm, the largest), control_points (the most), settings (as stored).

Notes: Edit Convert to Curve: the record takes the settings given (the others as stored) and its splines are fitted again, keeping their ids; an out-of-date record becomes current; refused with nothing changed as [Linked Convert to Curve and Edit Convert to Curve](../topics/sketch-commands.md#linked-convert-to-curve-and-edit-convert-to-curve) says; result `fit`, `made`, `splines`, `tolerance`, `deviation`, `control_points`, `settings`; undo step `Edit Convert to Curve in <sketch>`

## Refusals and errors

- Edit Convert to Curve: the record takes the settings given (the others as stored) and its splines are fitted again, keeping their ids; an out-of-date record becomes current; refused with nothing changed as [Linked Convert to Curve and Edit Convert to Curve](../topics/sketch-commands.md#linked-convert-to-curve-and-edit-convert-to-curve) says; result `fit`, `made`, `splines`, `tolerance`, `deviation`, `control_points`, `settings`; undo step `Edit Convert to Curve in <sketch>`
- Refused in words, the sketch unchanged, when the fit misses the tolerance with the control points allowed or a setting is out of range.

## Also described in

- [Sketch commands › Linked Convert to Curve and Edit Convert to Curve](../topics/sketch-commands.md#linked-convert-to-curve-and-edit-convert-to-curve)
