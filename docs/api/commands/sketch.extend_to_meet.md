# `sketch.extend_to_meet`

Extend to Meet: two curves (line + line, line + arc, arc + arc) extended or shortened to a point where their whole lines and circles meet, the two ends becoming one shared point. Each curve keeps the part around its pick; of the meeting points the one nearest the picks is taken (result 0), and result counts round through the others (an arc can reach a point in its gap either way round). Constraints and dimensions on the curves stay: a length or an arc length takes the new value. Refused in words for parallel or collinear lines, circles that do not meet or share a centre, and projected curves.

A command of [Sketch commands › Texts in exported files](../topics/sketch-commands.md#texts-in-exported-files). Run as `{"cmd": "sketch.extend_to_meet", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `a` | string |  |  | yes | The first curve (c<n>), a line or an arc |
| `at_a` | array of number | mm |  | yes | The pick on the first curve: the part that stays: [x, y] in mm, sketch coordinates (numbers only) |
| `at_b` | array of number | mm |  | yes | The pick on the second curve: the part that stays: [x, y] in mm, sketch coordinates (numbers only) |
| `b` | string |  |  | yes | The second curve (c<n>) |
| `drawing_sketch` | object | mm |  | yes, or `sketch` | In place of sketch: a sketch under a drawing view, which the command edits as it edits a design sketch, in the sketch's own coordinates (true size, mm), changing nothing of the design; give either sketch or drawing_sketch, not both |
| `sketch` | string |  |  | yes, or `drawing_sketch` | The sketch (a planar sketch's uid); give either sketch or drawing_sketch, not both |
| `result` | integer |  |  | no | Which result, nearest the picks first (0, the default), counted round |

## Example

```json
{
  "a": "c3",
  "at_a": [
    2,
    0
  ],
  "at_b": [
    20,
    8
  ],
  "b": "c4",
  "cmd": "sketch.extend_to_meet",
  "sketch": "F1"
}
```

## Result

joined (the shared point), results (how many there are), result (the one taken).

Notes: extends or shortens both curves to a point where their whole lines and circles meet, the two ends becoming one point; constraints and dimensions on the curves keep their meaning (a length or an arc length takes the new value); refused in words where they never meet; result: the editing commands' fields, `joined` (the shared point), `results` (how many there were), `result` (the one taken); one undo step `Extend to Meet in <sketch>`; see [Extend to Meet in a sketch](../topics/sketch-commands.md#extend-to-meet-in-a-sketch)

## Refusals and errors

- extends or shortens both curves to a point where their whole lines and circles meet, the two ends becoming one point; constraints and dimensions on the curves keep their meaning (a length or an arc length takes the new value); refused in words where they never meet; result: the editing commands' fields, `joined` (the shared point), `results` (how many there were), `result` (the one taken); one undo step `Extend to Meet in <sketch>`; see [Extend to Meet in a sketch](../topics/sketch-commands.md#extend-to-meet-in-a-sketch)
- Refused in words for parallel or collinear lines, circles that do not meet or share a centre, and projected curves.

## Also described in

- [Sketch-wide behaviour › The work steps of a sketch](../topics/sketch-wide-behaviour.md#the-work-steps-of-a-sketch)
- [Sketch commands › Trim, Extend and Break](../topics/sketch-commands.md#trim-extend-and-break)
- [Sketch commands › Trim, Extend and Break › Starting from the sketch as shown](../topics/sketch-commands.md#starting-from-the-sketch-as-shown)
- [Sketch commands › Extend to Meet in a sketch](../topics/sketch-commands.md#extend-to-meet-in-a-sketch)
