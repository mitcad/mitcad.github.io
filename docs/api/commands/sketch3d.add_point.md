# `sketch3d.add_point`

A new point.

A command of [3D sketch commands › Drawing in a 3D sketch](../topics/3d-sketch-commands.md#drawing-in-a-3d-sketch). Run as `{"cmd": "sketch3d.add_point", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `at` | array of number or string | mm |  | yes | Where: [x, y, z]; a coordinate is a number (mm) or a text, an expression of parameters ("w", "w/2", "h + 3"), kept as a dimension from the sketch's origin so that the point follows the parameters (model_reference {"section": "Point coordinates as expressions"}) |
| `sketch` | string |  |  | yes | The 3D sketch (its uid) |
| `fixed` | boolean |  | `false` | no | Fixed where it is |
| `source` | string or object |  |  | no | Attached to a source point, or put on a source curve or face: "origin", or an object that names its kind by its keys ({"body", "vertex"}, {"body", "edge", "at"}, {"body", "face"}, {"sketch", "point"}, {"sketch", "curve", "at"}, {"feature"}), with "occurrence" (and "context") for another component's geometry |
| `unlink_if_moved` | boolean |  | `false` | no | While the sketch is edited: a source that a later feature (a joint) moves relative to the sketch's component is left out and the point stays where it is given, instead of refused; notes say so |

## Example

```json
{
  "at": [
    "w",
    0,
    "h"
  ],
  "cmd": "sketch3d.add_point",
  "sketch": "F1"
}
```

## Result

made.

`made` the point; `Add Point`

## Refusals and errors

- `at` [x, y, z] (its coordinates may be expressions; a point id is refused), `source` (optional: a [linked source](../topics/3d-sketch-commands.md#sources-of-linked-references): a source point the point is attached to, a source curve it is put on, a face of a body it lies on, a construction point), `fixed` (default false: a Fix where it is)

## Also described in

- [Geometry a later feature moves](../topics/geometry-a-later-feature-moves.md)
- [3D sketch commands › Drawing in a 3D sketch › Coordinates written as expressions](../topics/3d-sketch-commands.md#coordinates-written-as-expressions)
- [3D sketch commands › Linked references of 3D sketches](../topics/3d-sketch-commands.md#linked-references-of-3d-sketches)
