# `sketch.break`

Break (crossings) or Split at Point (point): splits a curve into pieces that all stay, sharing their ends; a line's pieces collinear, an arc's equal; constraints and dimensions go to the piece they belong to.

A command of [Sketch commands › Texts in exported files](../topics/sketch-commands.md#texts-in-exported-files). Run as `{"cmd": "sketch.break", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `at` | array or string |  |  | yes | The pick [x, y]; with mode point also an existing point id (p<n>) that becomes the shared end |
| `curve` | string |  |  | yes | The curve (c<n>) |
| `drawing_sketch` | object | mm |  | yes, or `sketch` | In place of sketch: a sketch under a drawing view, which the command edits as it edits a design sketch, in the sketch's own coordinates (true size, mm), changing nothing of the design; give either sketch or drawing_sketch, not both |
| `sketch` | string |  |  | yes, or `drawing_sketch` | The sketch (a planar sketch's uid); give either sketch or drawing_sketch, not both |
| `mode` | one of `crossings`, `point` |  |  | no | crossings (default): at the crossings around the pick; point: at the curve point nearest the pick |

## Example

```json
{
  "at": [
    5,
    0
  ],
  "cmd": "sketch.break",
  "curve": "c3",
  "sketch": "F1"
}
```

```json
{
  "at": [
    2,
    0
  ],
  "cmd": "sketch.break",
  "curve": "c3",
  "mode": "point",
  "sketch": "F1"
}
```

## Result

made (the pieces, the curve first), notes.

Notes: splits a curve into pieces that all stay, sharing one point at each split: `crossings` (Break) at the cuts that bound the piece around `at`, on one side or both, found as `sketch.trim` finds them; `point` (Split at Point) at the curve point nearest `at`, or at the existing point `at` names, which becomes the pieces' shared end; constraints and dimensions of the curve go to the piece they belong to; result: `made` (the pieces in order along the curve, the curve first), `notes`; one undo step `Break` (`Split at Point` for `point`), and a work step `break` (`split`); the pieces, the hand-over and the refusals: see [Break and Split at Point](../topics/sketch-commands.md#break-and-split-at-point)

## Refusals and errors

- splits a curve into pieces that all stay, sharing one point at each split: `crossings` (Break) at the cuts that bound the piece around `at`, on one side or both, found as `sketch.trim` finds them; `point` (Split at Point) at the curve point nearest `at`, or at the existing point `at` names, which becomes the pieces' shared end; constraints and dimensions of the curve go to the piece they belong to; result: `made` (the pieces in order along the curve, the curve first), `notes`; one undo step `Break` (`Split at Point` for `point`), and a work step `break` (`split`); the pieces, the hand-over and the refusals: see [Break and Split at Point](../topics/sketch-commands.md#break-and-split-at-point)

## Also described in

- [Feature definitions › sketch › Offsets of a sketch](../topics/feature-definitions.md#offsets-of-a-sketch)
- [Sketch-wide behaviour › The work steps of a sketch](../topics/sketch-wide-behaviour.md#the-work-steps-of-a-sketch)
- [Sketch-wide behaviour › Reported designs of sketch, sheet and pattern edits](../topics/sketch-wide-behaviour.md#reported-designs-of-sketch-sheet-and-pattern-edits)
- [Sketch commands › Trim, Extend and Break](../topics/sketch-commands.md#trim-extend-and-break)
- [Sketch commands › Trim, Extend and Break › Starting from the sketch as shown](../topics/sketch-commands.md#starting-from-the-sketch-as-shown)
- [Sketch commands › Trim, Extend and Break › Trim and Extend keep a mirror's copy](../topics/sketch-commands.md#trim-and-extend-keep-a-mirrors-copy)
- [Sketch commands › Sketch blocks](../topics/sketch-commands.md#sketch-blocks)
- [Separating a joint](../topics/separating-a-joint.md)
- [Kinds of sketch constraints › Constraints and dimensions on Fit Point Spline handles](../topics/kinds-of-sketch-constraints.md#constraints-and-dimensions-on-fit-point-spline-handles)
- [Trim, Extend, Break and Offset in a 3D sketch](../topics/trim-extend-break-and-offset-in-a-3d-sketch.md)
