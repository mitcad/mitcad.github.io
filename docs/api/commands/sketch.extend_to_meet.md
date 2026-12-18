# `sketch.extend_to_meet`

Extend to Meet: two curves (line + line, line + arc, arc + arc) extended or shortened to a point where their whole lines and circles meet, the two ends becoming one shared point. Each curve keeps the part around its pick; of the meeting points the one nearest the picks is taken (result 0), and result counts round through the others (an arc can reach a point in its gap either way round). Constraints and dimensions on the curves stay: a length or an arc length takes the new value. Refused in words for parallel or collinear lines, circles that do not meet or share a centre, and projected curves.

A command of [Sketch commands](../topics/sketch-commands.md). Run as `{"cmd": "sketch.extend_to_meet", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `a` | string |  |  | yes | The first curve (c<n>), a line or an arc |
| `at_a` | array of number | mm |  | yes | The pick on the first curve: the part that stays: [x, y] in mm, sketch coordinates (numbers only) |
| `at_b` | array of number | mm |  | yes | The pick on the second curve: the part that stays: [x, y] in mm, sketch coordinates (numbers only) |
| `b` | string |  |  | yes | The second curve (c<n>) |
| `sketch` | string |  |  | yes | The sketch (a planar sketch's uid) |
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

Notes: extends or shortens both curves to a point where their whole lines and circles meet, the two ends becoming one point; constraints and dimensions on the curves keep their meaning (a length or an arc length takes the new value); refused in words where they never meet; result `joined` (the shared point), `results`, `result`; see Extend to Meet

result: the editing commands' fields, `joined` (the shared point), `results` (how many results there were), `result` (the one taken)

## Refusals and errors

- extends or shortens both curves to a point where their whole lines and circles meet, the two ends becoming one point; constraints and dimensions on the curves keep their meaning (a length or an arc length takes the new value); refused in words where they never meet; result `joined` (the shared point), `results`, `result`; see Extend to Meet
- Refused in words for parallel or collinear lines, circles that do not meet or share a centre, and projected curves.

## In the reference

`sketch.extend_to_meet` extends or shortens two curves to a point where they meet, so that they end in one shared corner point: two lines, a line and an arc, or two arcs. One undo step, `Extend to Meet in <sketch>`; the work step's kind is `extend_to_meet`, with both curves as `changed`.

```json
{"cmd": "sketch.extend_to_meet", "sketch": "F1", "a": "c3", "at_a": [2, 0],
 "b": "c4", "at_b": [20, 12]}
```

## Also described in

- [Extend to Meet starts from the sketch as shown](../topics/extend-to-meet-starts-from-the-sketch-as-shown.md)
- [Extend to Meet in a sketch](../topics/extend-to-meet-in-a-sketch.md)
