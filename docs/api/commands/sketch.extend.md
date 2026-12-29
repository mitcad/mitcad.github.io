# `sketch.extend`

Extends the end of a line or arc nearest a place to the next curve.

A command of [Sketch commands › Texts in exported files](../topics/sketch-commands.md#texts-in-exported-files). Run as `{"cmd": "sketch.extend", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `at` | array of number | mm |  | yes | Near the end to extend: [x, y] in mm, sketch coordinates (numbers only) |
| `curve` | string |  |  | yes | The curve (c<n>) |
| `drawing_sketch` | object | mm |  | yes, or `sketch` | In place of sketch: a sketch under a drawing view, which the command edits as it edits a design sketch, in the sketch's own coordinates (true size, mm), changing nothing of the design; give either sketch or drawing_sketch, not both |
| `sketch` | string |  |  | yes, or `drawing_sketch` | The sketch (a planar sketch's uid); give either sketch or drawing_sketch, not both |

## Example

```json
{
  "at": [
    9,
    0
  ],
  "cmd": "sketch.extend",
  "curve": "c3",
  "sketch": "F1"
}
```

## Result

joined (the point reached).

Notes: extends the end nearest `at` (a line or an arc) to the next curve; an arc extended all the way round becomes a circle; reaching an existing point joins it (a shared end; a projected or computed point holds the end with a point-to-point `coincident` instead), elsewhere the end lies on the curve; result `joined`: the point reached, when it joined one ([Points that become one](../topics/sketch-commands.md#points-that-become-one)); the solve starts from the sketch as shown, and a `symmetric` of the whole curve keeps holding the curve as it was ([Trim, Extend and Break](../topics/sketch-commands.md#trim-extend-and-break))

## Also described in

- [Feature definitions › sketch › Patterns of a sketch](../topics/feature-definitions.md#patterns-of-a-sketch)
- [Feature definitions › sketch › Offsets of a sketch](../topics/feature-definitions.md#offsets-of-a-sketch)
- [Sketch-wide behaviour › The work steps of a sketch](../topics/sketch-wide-behaviour.md#the-work-steps-of-a-sketch)
- [Sketch commands › Points that become one](../topics/sketch-commands.md#points-that-become-one)
- [Sketch commands › Trim, Extend and Break](../topics/sketch-commands.md#trim-extend-and-break)
- [Sketch commands › Trim, Extend and Break › Starting from the sketch as shown](../topics/sketch-commands.md#starting-from-the-sketch-as-shown)
- [Sketch commands › Trim, Extend and Break › Trim and Extend keep a mirror's copy](../topics/sketch-commands.md#trim-and-extend-keep-a-mirrors-copy)
- [Sketch commands › Extend to Meet in a sketch](../topics/sketch-commands.md#extend-to-meet-in-a-sketch)
- [Sketch commands › Sketch offsets › Deleting a derived offset's whole result](../topics/sketch-commands.md#deleting-a-derived-offsets-whole-result)
- [Separating a joint](../topics/separating-a-joint.md)
- [Sketch Fillet on a mirrored arc](../topics/sketch-fillet-on-a-mirrored-arc.md)
- [Trim, Extend, Break and Offset in a 3D sketch](../topics/trim-extend-break-and-offset-in-a-3d-sketch.md)
