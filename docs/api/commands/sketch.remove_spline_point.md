# `sketch.remove_spline_point`

Removes a point of a spline; the spline stays, fitted again through the rest or with one control point and one knot fewer. Constraints and dimensions on the point, and on a tangent handle a new end loses, go too (removed). sketch.remove of the point deletes the spline instead.

A command of [Sketch commands › Texts in exported files](../topics/sketch-commands.md#texts-in-exported-files). Run as `{"cmd": "sketch.remove_spline_point", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `curve` | string |  |  | yes | The spline (c<n>) |
| `point` | string |  |  | yes | Its fit or control point (p<n>) |
| `sketch` | string |  |  | yes | The sketch (a planar sketch's uid) |

## Example

```json
{
  "cmd": "sketch.remove_spline_point",
  "curve": "c3",
  "point": "p5",
  "sketch": "F1"
}
```

## Result

Notes: the point leaves the spline, which stays and keeps its id: a fitted spline is fitted again through the rest, a spline by control points loses the point and one interior knot; constraints and dimensions on the point, and on a tangent handle the spline then no longer has, go with it (unlike `sketch.remove`, which deletes the spline with its point); one undo step `Remove Spline Point in <sketch>`, result `removed`; refused in words where too few points would remain, for a point another curve uses, a projected or derived offset's curve, and the point where a spline by control points closes; see [Remove Point on a spline](../topics/sketch-commands.md#remove-point-on-a-spline)

## Refusals and errors

- the point leaves the spline, which stays and keeps its id: a fitted spline is fitted again through the rest, a spline by control points loses the point and one interior knot; constraints and dimensions on the point, and on a tangent handle the spline then no longer has, go with it (unlike `sketch.remove`, which deletes the spline with its point); one undo step `Remove Spline Point in <sketch>`, result `removed`; refused in words where too few points would remain, for a point another curve uses, a projected or derived offset's curve, and the point where a spline by control points closes; see [Remove Point on a spline](../topics/sketch-commands.md#remove-point-on-a-spline)

## Also described in

- [Sketch commands › Remove Point on a spline](../topics/sketch-commands.md#remove-point-on-a-spline)
- [Simplify Spline](../topics/simplify-spline.md)
