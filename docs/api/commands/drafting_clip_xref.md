# `drafting_clip_xref`

Clips a block reference or an external reference of a drawing's 2D drafting, one undo step: a new boundary (two points: a rectangle's corners; three or more: a polygon whose sides do not cross) in the space's coordinates replaces an old one and is kept in the reference's block coordinates, so it moves, turns and scales with the reference; the reference then shows only what lies inside it (outside with invert), curves and fills cut at the boundary. Without a boundary: on turns clipping on or off (the boundary kept), invert inverts the reference's own boundary, delete takes it out, generate_polyline draws it as a closed polyline on the current layer.

A command of [2D drafting › References clipped, opened and edited › `drafting_clip_xref`](../topics/2d-drafting.md#drafting_clip_xref). Run as `{"cmd": "drafting_clip_xref", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing, by id (D1) or name |
| `reference` | string |  |  | yes | The block reference or external reference, by its handle |
| `boundary` | array of array of number |  |  | no | A new boundary in the space's coordinates: two corners of a rectangle, or three or more points of a polygon |
| `delete` | boolean |  |  | no | Take the boundary out |
| `generate_polyline` | boolean |  |  | no | Draw the boundary as a closed polyline |
| `invert` | boolean |  |  | no | Keep what lies outside the boundary; without a boundary, the reference's own boundary inverted (true) or not |
| `on` | boolean |  |  | no | Clipping on or off, the boundary kept |
| `sheet` | integer |  |  | no | A sheet (from 0): the reference is in its paper space; left out, in the model space |

## Example

```json
{
  "boundary": [
    [
      0,
      0
    ],
    [
      40,
      30
    ]
  ],
  "cmd": "drafting_clip_xref",
  "drawing": "D1",
  "reference": "2A0"
}
```

```json
{
  "cmd": "drafting_clip_xref",
  "drawing": "D1",
  "on": false,
  "reference": "2A0"
}
```

## Result

drawing, reference, clip (boundary in block coordinates, inverted, on; null without one), polyline.

## Refusals and errors

- Refused in words: a boundary enclosing nothing or whose sides cross (`The clip boundary's sides cross each other.`), a reference without a boundary for `on`, `invert` and `generate_polyline` (`The reference has no clip boundary.`), an entity that is no block reference.

## In the reference

```json
{"cmd": "drafting_clip_xref", "drawing": "D1", "reference": "2A0", "boundary": [[0, 0], [40, 30]]}
{"cmd": "drafting_clip_xref", "drawing": "D1", "reference": "2A0", "boundary": [[0, 0], [50, 0], [25, 30]], "invert": true}
{"cmd": "drafting_clip_xref", "drawing": "D1", "reference": "2A0", "on": false}
{"cmd": "drafting_clip_xref", "drawing": "D1", "reference": "2A0", "delete": true}
```

`reference`: a block reference or an external reference by its handle, in the model space or a sheet's paper space (`sheet`). `boundary`, in the space's coordinates: two points are a rectangle's corners, three or more a polygon; it replaces an old boundary; `invert` keeps what lies outside it. Without a boundary: `on` turns clipping on or off, `invert` inverts the reference's own boundary, `delete` takes it out, `generate_polyline` draws it as a closed polyline on the current layer (its handle is `polyline`). Refused in words: a boundary enclosing nothing or whose sides cross (`The clip boundary's sides cross each other.`), a reference without a boundary for `on`, `invert` and `generate_polyline` (`The reference has no clip boundary.`), an entity that is no block reference. One undo step. Result: `drawing`, `reference`, `clip` (`boundary` in the block's coordinates, `inverted`, `on`, the kept `front` and `back`; null without one), `polyline`.
