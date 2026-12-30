# `drafting_from_sketch`

Copies a 2D sketch's curves into a drawing's model space, or with sheet into that sheet's paper space, as one undo step: lines, circles, arcs, ellipses and splines as the drafting entities of their shape, lone points as points, texts as their glyph outlines; construction curves and points and center lines on the layer construction, marked with MitCad's extended data MITCAD_SKETCH (construction or centerline), the rest on layer 0; scaled into the drawing's unit; nothing constrained.

A command of [2D drafting › Sketch interop › `drafting_from_sketch`](../topics/2d-drafting.md#drafting_from_sketch). Run as `{"cmd": "drafting_from_sketch", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing, by id (D1) or name |
| `sketch` | string |  |  | yes | The 2D sketch's feature id (F1) |
| `at` | array of number |  |  | no | Where the base point goes, in the space's unit (the first item's first point, or the sketch's origin for the whole sketch); left out, at the base point itself |
| `items` | array of string |  |  | no | Its points, curves and texts to copy (p3, c4, t5), as sketch_fragment takes them; left out, every curve, point and text but the axes and the origin |
| `sheet` | integer |  |  | no | A sheet (from 0): its paper space; left out, the drawing's model space |

## Example

```json
{
  "cmd": "drafting_from_sketch",
  "drawing": "D1",
  "sketch": "F1"
}
```

## Result

drawing, handles (in draw order), left_out (curves no drafting entity holds).

## Refusals and errors

- `sketch`: a 2D sketch; a 3D sketch is refused in words.

## In the reference

A sketch's curves, points and texts into a drawing's space.

```json
{"cmd": "drafting_from_sketch", "drawing": "D1", "sketch": "F1"}
```

```json
{"cmd": "drafting_from_sketch", "drawing": "D1", "sheet": 0, "sketch": "F1",
 "items": ["c4", "c7", "t2"], "at": [100, 50]}
```

- `drawing`, `sheet` (optional): the space, as `drafting_paste` takes it.
- `sketch`: a 2D sketch; a 3D sketch is refused in words.
- `items` (optional): its points, curves and texts as `sketch_fragment` takes them, the base point the first one's first point. Left out: every curve, point and text but the axes and the origin, the base point the sketch's origin.
- `at` (optional): where the base point goes; at the base point itself when left out, so a whole sketch keeps its coordinates.
- One undo step, `Copy Sketch1 into the model space of Drawing1`. Answer: `drawing`, `handles` (the new entities in draw order) and `left_out` (curves no entity holds, as a spline whose knots do not fit).
