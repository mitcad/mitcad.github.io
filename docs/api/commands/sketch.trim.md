# `sketch.trim`

Removes the piece of a curve around a place between its cuts: the curves that cross it and the sketch points lying on it (not its own points).

A command of [Sketch commands › Texts in exported files](../topics/sketch-commands.md#texts-in-exported-files). Run as `{"cmd": "sketch.trim", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `at` | array of number | mm |  | yes | The piece's place: [x, y] in mm, sketch coordinates (numbers only) |
| `curve` | string |  |  | yes | The curve (c<n>) |
| `drawing_sketch` | object | mm |  | yes, or `sketch` | In place of sketch: a sketch under a drawing view, which the command edits as it edits a design sketch, in the sketch's own coordinates (true size, mm), changing nothing of the design; give either sketch or drawing_sketch, not both |
| `sketch` | string |  |  | yes, or `drawing_sketch` | The sketch (a planar sketch's uid); give either sketch or drawing_sketch, not both |

## Example

```json
{
  "at": [
    5,
    0
  ],
  "cmd": "sketch.trim",
  "curve": "c3",
  "sketch": "F1"
}
```

## Result

Notes: removes the piece around `at` between its cuts: where other curves cross it and at every lone point and other curve's end lying on it (not another curve's centre, an ellipse's major point, a conic's shoulder or a spline's inner point; within a millionth of the sketch's size, the diagonal of its curves' bounds taken as at least 1 mm; never its own ends, centre or fit points, and no cut at an open curve's own end), the piece the application's Trim and Break preview; a curve with no cut, a closed one with fewer than two, is deleted; a cut at a point lying on the curve ends there in that point, whose point-on-curve constraint on the curve goes; a cut end on an existing point becomes that point, so that both curves of a crossing trimmed there share one end; a projected or computed point holds it with a point-to-point `coincident` instead, and elsewhere (a T) the end is a new point on the crossing curve ([Points that become one](../topics/sketch-commands.md#points-that-become-one)); a joined end that meets a curve there tangentially gets a `tangent` to it, and a `tangent` that held the cut-off end to a curve the trimmed curve then misses goes; a curve trimmed in the middle falls into two, a line's pieces `collinear` and an arc's or an elliptical arc's `equal`, so that they stay on one line or curve; of a closed spline the rest becomes a spline by control points; the solve starts from the sketch as shown; a `symmetric` of the whole curve (Mirror's) keeps holding the curve as it was; refusals and the curves first freed: see [Trim, Extend and Break](../topics/sketch-commands.md#trim-extend-and-break)

## Refusals and errors

- removes the piece around `at` between its cuts: where other curves cross it and at every lone point and other curve's end lying on it (not another curve's centre, an ellipse's major point, a conic's shoulder or a spline's inner point; within a millionth of the sketch's size, the diagonal of its curves' bounds taken as at least 1 mm; never its own ends, centre or fit points, and no cut at an open curve's own end), the piece the application's Trim and Break preview; a curve with no cut, a closed one with fewer than two, is deleted; a cut at a point lying on the curve ends there in that point, whose point-on-curve constraint on the curve goes; a cut end on an existing point becomes that point, so that both curves of a crossing trimmed there share one end; a projected or computed point holds it with a point-to-point `coincident` instead, and elsewhere (a T) the end is a new point on the crossing curve ([Points that become one](../topics/sketch-commands.md#points-that-become-one)); a joined end that meets a curve there tangentially gets a `tangent` to it, and a `tangent` that held the cut-off end to a curve the trimmed curve then misses goes; a curve trimmed in the middle falls into two, a line's pieces `collinear` and an arc's or an elliptical arc's `equal`, so that they stay on one line or curve; of a closed spline the rest becomes a spline by control points; the solve starts from the sketch as shown; a `symmetric` of the whole curve (Mirror's) keeps holding the curve as it was; refusals and the curves first freed: see [Trim, Extend and Break](../topics/sketch-commands.md#trim-extend-and-break)

## Also described in

- [Feature definitions › sketch › Patterns of a sketch](../topics/feature-definitions.md#patterns-of-a-sketch)
- [Feature definitions › sketch › Offsets of a sketch](../topics/feature-definitions.md#offsets-of-a-sketch)
- [Sketch-wide behaviour › The work steps of a sketch](../topics/sketch-wide-behaviour.md#the-work-steps-of-a-sketch)
- [Sketch-wide behaviour › Reported designs of sketch, sheet and pattern edits](../topics/sketch-wide-behaviour.md#reported-designs-of-sketch-sheet-and-pattern-edits)
- [Sketch commands › Remove Point on a spline](../topics/sketch-commands.md#remove-point-on-a-spline)
- [Sketch commands › Points that become one](../topics/sketch-commands.md#points-that-become-one)
- [Sketch commands › Trim, Extend and Break](../topics/sketch-commands.md#trim-extend-and-break)
- [Sketch commands › Trim, Extend and Break › Starting from the sketch as shown](../topics/sketch-commands.md#starting-from-the-sketch-as-shown)
- [Sketch commands › Trim, Extend and Break › Trim and Extend keep a mirror's copy](../topics/sketch-commands.md#trim-and-extend-keep-a-mirrors-copy)
- [Sketch commands › Trim, Extend and Break › Break and Split at Point](../topics/sketch-commands.md#break-and-split-at-point)
- [Sketch commands › Extend to Meet in a sketch](../topics/sketch-commands.md#extend-to-meet-in-a-sketch)
- [Sketch commands › Sketch offsets › Deleting a derived offset's whole result](../topics/sketch-commands.md#deleting-a-derived-offsets-whole-result)
- [Sketch commands › Sketch blocks](../topics/sketch-commands.md#sketch-blocks)
- [Separating a joint](../topics/separating-a-joint.md)
- [Sketch Fillet on a mirrored arc](../topics/sketch-fillet-on-a-mirrored-arc.md)
- [Kinds of sketch constraints › Constraints and dimensions on Fit Point Spline handles](../topics/kinds-of-sketch-constraints.md#constraints-and-dimensions-on-fit-point-spline-handles)
- [Trim, Extend, Break and Offset in a 3D sketch](../topics/trim-extend-break-and-offset-in-a-3d-sketch.md)
