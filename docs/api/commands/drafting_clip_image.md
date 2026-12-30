# `drafting_clip_image`

Clips an image or a PDF underlay of a drawing's 2D drafting, one undo step: op new gives a new boundary (points: two opposite corners of a rectangle, or a polygon of three points or more, in the space; inverted keeps what is outside it), on and off apply the boundary it has or not, delete takes the boundary away, invert switches what it keeps.

A command of [2D drafting › Images and PDF underlays › `drafting_clip_image`](../topics/2d-drafting.md#drafting_clip_image). Run as `{"cmd": "drafting_clip_image", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing, by id (D1) or name |
| `handle` | string |  |  | yes | The image or PDF underlay, by its handle |
| `op` | one of `new`, `on`, `off`, `delete`, `invert` |  |  | yes | What is done to the clip |
| `inverted` | boolean |  |  | no | The new boundary keeps what is outside it |
| `points` | array of array of number |  |  | no | The new boundary's points (op new) |
| `sheet` | integer |  |  | no | A sheet (from 0): the entity is in its paper space; left out, in the model space |

## Example

```json
{
  "cmd": "drafting_clip_image",
  "drawing": "D1",
  "handle": "2A0",
  "op": "new",
  "points": [
    [
      10,
      10
    ],
    [
      60,
      40
    ]
  ]
}
```

## Result

drawing, handle.

## In the reference

```json
{"cmd": "drafting_clip_image", "drawing": "D1", "handle": "2A", "op": "new", "points": [[10, 60], [35, 85]]}
```

- `op`: `new` with `points` (two opposite corners of a rectangle, or a polygon of three points or more, in the space; `inverted` keeps what is outside it), `on`, `off` (the boundary kept, not applied), `delete`, `invert`. An image or a PDF underlay; `sheet` as above.
