# `sketch3d.attach`

Attaches a point to a source point, or puts it on a source curve or face.

A command of [3D sketches: `spatial_sketch` and `sketch3d` › Linked references of 3D sketches](../topics/3d-sketches-spatial_sketch-and-sketch3d.md#linked-references-of-3d-sketches). Run as `{"cmd": "sketch3d.attach", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `point` | string |  |  | yes | The point (p<n>) |
| `sketch` | string |  |  | yes | The 3D sketch (its uid) |
| `source` | string or object |  |  | yes | The source: "origin", or an object that names its kind by its keys ({"body", "vertex"}, {"body", "edge", "at"}, {"body", "face"}, {"sketch", "point"}, {"sketch", "curve", "at"}, {"feature"}), with "occurrence" (and "context") for another component's geometry |
| `projected` | boolean |  | `false` | no | The source projected onto the sketch's plane instead of in true 3D |

## Example

```json
{
  "cmd": "sketch3d.attach",
  "point": "p1",
  "sketch": "F1",
  "source": "origin"
}
```

## Result

a source point: an attachment; a source curve: a Point on Curve relation on its reference curve, made or reused (`reference`); `made` the relation. A point attached already is refused (Detach first)

an On Face relation; `made` the relation. The same face twice is refused, `projected` is refused for a face; a point may lie on several faces (on two it slides along where they meet). A point attached to a source point is refused (Detach first)

## Refusals and errors

- A point attached already is refused (Detach first)
- The same face twice is refused, `projected` is refused for a face; a point may lie on several faces (on two it slides along where they meet).
- A point attached to a source point is refused (Detach first)

## Also described in

- [3D sketches: `spatial_sketch` and `sketch3d`](../topics/3d-sketches-spatial_sketch-and-sketch3d.md)
