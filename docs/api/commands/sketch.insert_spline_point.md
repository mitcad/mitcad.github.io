# `sketch.insert_spline_point`

A point on a spline where it is nearest a place.

A command of [Sketch commands › Texts in exported files](../topics/sketch-commands.md#texts-in-exported-files). Run as `{"cmd": "sketch.insert_spline_point", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `at` | array of number | mm |  | yes | Near where: [x, y] in mm, sketch coordinates (numbers only) |
| `curve` | string |  |  | yes | The spline (c<n>) |
| `sketch` | string |  |  | yes | The sketch (a planar sketch's uid) |

## Example

```json
{
  "at": [
    5,
    2
  ],
  "cmd": "sketch.insert_spline_point",
  "curve": "c3",
  "sketch": "F1"
}
```

## Result

made (the point).

Notes: a point on the spline where it is nearest `at`: a fit point between its neighbours, or a control point by knot insertion that keeps the shape exactly; one undo step `Insert Spline Point in <sketch>`; result `made`: the new point; see [Insert Point on a spline](../topics/sketch-commands.md#insert-point-on-a-spline)

## Also described in

- [Sketch commands › Insert Point on a spline](../topics/sketch-commands.md#insert-point-on-a-spline)
- [Sketch commands › Remove Point on a spline](../topics/sketch-commands.md#remove-point-on-a-spline)
