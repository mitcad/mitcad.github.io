# `sketch3d.include`

Makes (or reuses) a source curve's reference curve.

A command of [3D sketches: `spatial_sketch` and `sketch3d` › Linked references of 3D sketches](../topics/3d-sketches-spatial_sketch-and-sketch3d.md#linked-references-of-3d-sketches). Run as `{"cmd": "sketch3d.include", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `sketch` | string |  |  | yes | The 3D sketch (its uid) |
| `source` | string or object |  |  | yes | The source curve: "origin", or an object that names its kind by its keys ({"body", "vertex"}, {"body", "edge", "at"}, {"body", "face"}, {"sketch", "point"}, {"sketch", "curve", "at"}, {"feature"}), with "occurrence" (and "context") for another component's geometry |
| `projected` | boolean |  | `false` | no | Projected onto the sketch's plane |

## Example

```json
{
  "cmd": "sketch3d.include",
  "sketch": "F2",
  "source": {
    "curve": "c3",
    "sketch": "F1"
  }
}
```

## Result

`made` the reference curve, `reused` (true when the sketch had it); undo step `Include in 3DSketch1` (`Project ...` when projected)

## Also described in

- [A 3D Equation Curve through a Move or a projection, and a Pipe wider than its near pass](../topics/a-3d-equation-curve-through-a-move-or-a-projection-and-a-pipe-wider-than-its-near-pass.md)
