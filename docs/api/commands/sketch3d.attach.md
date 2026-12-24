# `sketch3d.attach`

Attaches a point to a source point, or puts it on a source curve or face.

A command of [3D sketch commands › Linked references of 3D sketches](../topics/3d-sketch-commands.md#linked-references-of-3d-sketches). Run as `{"cmd": "sketch3d.attach", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `point` | string |  |  | yes | The point (p<n>) |
| `sketch` | string |  |  | yes | The 3D sketch (its uid) |
| `source` | string or object |  |  | yes | The source: "origin", or an object that names its kind by its keys ({"body", "vertex"}, {"body", "edge", "at"}, {"body", "face"}, {"sketch", "point"}, {"sketch", "curve", "at"}, {"feature"}), with "occurrence" (and "context") for another component's geometry |
| `projected` | boolean |  | `false` | no | The source projected onto the sketch's plane instead of in true 3D |
| `unlink_if_moved` | boolean |  | `false` | no | While the sketch is edited: a source that a later feature (a joint) moves relative to the sketch's component is left out and the point stays where it is given, instead of refused; notes say so |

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

a source point: an attachment; a source curve: a Point on Curve relation on its reference curve, made or reused (`reference`); a face: an On Face relation; `made` the relation; `Attach`. Refused: a point attached to a source point already (Detach first), whatever the new source; a point on a reference curve or a face attached to a source point; the same curve or the same face twice. A point may lie on several faces (on two it slides along where they meet)

## Refusals and errors

- `point`, `source`, `projected` (default false; refused for a face)
- Refused: a point attached to a source point already (Detach first), whatever the new source; a point on a reference curve or a face attached to a source point; the same curve or the same face twice.

## Also described in

- [Geometry a later feature moves](../topics/geometry-a-later-feature-moves.md)
- [3D sketch commands › Drawing in a 3D sketch › The application's drawing tools](../topics/3d-sketch-commands.md#the-applications-drawing-tools)
- [3D sketch commands › Editing 3D sketches › Editing in the application](../topics/3d-sketch-commands.md#editing-in-the-application)
