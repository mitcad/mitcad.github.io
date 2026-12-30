# `drafting_paste`

Pastes a drafting clip (from the drafting_copy query, or the clipboard a drafting_command_line copy gave) into a drawing's model space, or with sheet into that sheet's paper space, as one undo step: its base point at at, scaled by the two spaces' units, layers, styles and blocks merged by name (the drawing's own win), every entity with a new handle.

A command of [2D drafting › The command line's clipboard › `drafting_paste`](../topics/2d-drafting.md#drafting_paste). Run as `{"cmd": "drafting_paste", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `clip` | object |  |  | yes | The clip as drafting_copy gives it: version, base, entities and the table entries they need |
| `drawing` | string |  |  | yes | The drawing, by id (D1) or name |
| `at` | array of number |  |  | no | Where the base point goes, in the space's unit; left out, at the base point itself |
| `sheet` | integer |  |  | no | A sheet (from 0): its paper space; left out, the drawing's model space |

## Example

```json
{
  "at": [
    100,
    0
  ],
  "clip": {
    "base": [
      0,
      0
    ],
    "entities": [],
    "version": 1
  },
  "cmd": "drafting_paste",
  "drawing": "D1"
}
```

## Result

drawing, handles (the pasted entities, in draw order).

## In the reference

```json
{"cmd": "drafting_paste", "drawing": "D2", "at": [100, 50],
 "clip": {"version": 1, "base": [0, 0],
          "entities": [{"type": "LINE", "start": [0, 0], "end": [10, 0]}]}}
```

- `drawing`, `sheet`: the space pasted into, as `drafting_copy`'s. `clip`: a clip. `at`: where its base point goes; left out, at the base point itself.
- One undo step (`Paste 2 entities into the model space of Drawing2`).
- Answer: `drawing` and `handles`, the pasted entities in draw order.

## Also described in

- [2D drafting › Sketch interop › `drafting_from_sketch`](../topics/2d-drafting.md#drafting_from_sketch)
