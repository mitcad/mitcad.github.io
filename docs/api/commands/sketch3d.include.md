# `sketch3d.include`

Makes (or reuses) a source curve's reference curve.

A command of [3D sketch commands › Linked references of 3D sketches](../topics/3d-sketch-commands.md#linked-references-of-3d-sketches). Run as `{"cmd": "sketch3d.include", …}`.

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

`made` the reference curve, `reused` (true when the sketch had it); `Include` (`Project` when projected)

## Also described in

- [Geometry a later feature moves](../topics/geometry-a-later-feature-moves.md)
- [Feature definitions › equation_curve › An equation curve through a Move or a projection, and a Pipe's near pass](../topics/feature-definitions.md#an-equation-curve-through-a-move-or-a-projection-and-a-pipes-near-pass)
