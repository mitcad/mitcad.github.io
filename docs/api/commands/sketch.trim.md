# `sketch.trim`

Removes the piece of a curve around a place between its cuts: the curves that cross it and the sketch points lying on it (not its own points).

A command of [Sketch commands](../topics/sketch-commands.md). Run as `{"cmd": "sketch.trim", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `at` | array of number | mm |  | yes | The piece's place: [x, y] in mm, sketch coordinates (numbers only) |
| `curve` | string |  |  | yes | The curve (c<n>) |
| `sketch` | string |  |  | yes | The sketch (a planar sketch's uid) |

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

Notes: removes the piece around `at` between its cuts: where other curves cross it and at every lone point and other curve's end lying on it (not another curve's centre, an ellipse's major point, a conic's shoulder or a spline's inner point; within a millionth of the sketch's size, at least 1 mm; never its own ends, centre or fit points, and no cut at an open curve's own end), the piece the app's Trim and Break preview; a curve with no cut, a closed one with fewer than two, is deleted; a cut at a point lying on the curve ends there in that point, whose point-on-curve constraint on the curve goes; a cut end on an existing point becomes that point, so that both curves of a crossing trimmed there share one end; a projected or computed point holds it with a point-to-point `coincident` instead, and elsewhere (a T) the end is a new point on the crossing curve (see [Points that become one](../topics/sketch-commands.md#points-that-become-one)); a joined end that meets a curve there tangentially gets a `tangent` to it, and a `tangent` that held the cut-off end to a curve no longer touching it then goes (same section); a curve trimmed in the middle falls into two, a line's pieces `collinear` and an arc's or an elliptical arc's `equal`, so that they stay on one line or curve; of a closed spline the rest becomes a spline by control points; refused for a projected curve (linked or not: `sketch.convert_projected` first, also for `sketch.extend`, `sketch.fillet` and `sketch.chamfer`); on a curve an offset made (either kind) all of that offset's curves first become plain sketch geometry, no longer tied to the source nor made again from it, with the note `the offset is no longer linked to its source` (also for `sketch.extend`, `sketch.fillet` and `sketch.chamfer`; see `offsets` in the sketch definition); on a pattern's curve (an original or a copy) that pattern is first freed into plain sketch geometry, with the note `the pattern's copies are now plain sketch geometry` (also for `sketch.extend`, `sketch.fillet` and `sketch.chamfer`; see `patterns` in the sketch definition); a trim or an extension that ends on a derived offset's curve ends in a plain point, since its curves take no constraints; a `symmetric` of the whole curve (Mirror's) keeps holding the curve as it was (Trim and Extend keep a mirror's copy)

## Refusals and errors

- removes the piece around `at` between its cuts: where other curves cross it and at every lone point and other curve's end lying on it (not another curve's centre, an ellipse's major point, a conic's shoulder or a spline's inner point; within a millionth of the sketch's size, at least 1 mm; never its own ends, centre or fit points, and no cut at an open curve's own end), the piece the app's Trim and Break preview; a curve with no cut, a closed one with fewer than two, is deleted; a cut at a point lying on the curve ends there in that point, whose point-on-curve constraint on the curve goes; a cut end on an existing point becomes that point, so that both curves of a crossing trimmed there share one end; a projected or computed point holds it with a point-to-point `coincident` instead, and elsewhere (a T) the end is a new point on the crossing curve (see [Points that become one](../topics/sketch-commands.md#points-that-become-one)); a joined end that meets a curve there tangentially gets a `tangent` to it, and a `tangent` that held the cut-off end to a curve no longer touching it then goes (same section); a curve trimmed in the middle falls into two, a line's pieces `collinear` and an arc's or an elliptical arc's `equal`, so that they stay on one line or curve; of a closed spline the rest becomes a spline by control points; refused for a projected curve (linked or not: `sketch.convert_projected` first, also for `sketch.extend`, `sketch.fillet` and `sketch.chamfer`); on a curve an offset made (either kind) all of that offset's curves first become plain sketch geometry, no longer tied to the source nor made again from it, with the note `the offset is no longer linked to its source` (also for `sketch.extend`, `sketch.fillet` and `sketch.chamfer`; see `offsets` in the sketch definition); on a pattern's curve (an original or a copy) that pattern is first freed into plain sketch geometry, with the note `the pattern's copies are now plain sketch geometry` (also for `sketch.extend`, `sketch.fillet` and `sketch.chamfer`; see `patterns` in the sketch definition); a trim or an extension that ends on a derived offset's curve ends in a plain point, since its curves take no constraints; a `symmetric` of the whole curve (Mirror's) keeps holding the curve as it was (Trim and Extend keep a mirror's copy)

## Also described in

- [Feature definitions › sketch](../topics/feature-definitions.md#sketch)
- [Sketch commands › Points that become one](../topics/sketch-commands.md#points-that-become-one)
- [Sketch commands › Remove Point on a spline](../topics/sketch-commands.md#remove-point-on-a-spline)
- [Trim, Extend and Break start from the sketch as shown](../topics/trim-extend-and-break-start-from-the-sketch-as-shown.md)
- [Extend to Meet starts from the sketch as shown](../topics/extend-to-meet-starts-from-the-sketch-as-shown.md)
- [Reported designs of four sheet, sketch and pattern fixes](../topics/reported-designs-of-four-sheet-sketch-and-pattern-fixes.md)
- [Trim and Extend keep a mirror's copy](../topics/trim-and-extend-keep-a-mirrors-copy.md)
- [The work steps of a sketch](../topics/the-work-steps-of-a-sketch.md)
- [Extend to Meet in a sketch](../topics/extend-to-meet-in-a-sketch.md)
