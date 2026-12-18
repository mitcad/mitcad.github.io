# `sketch.redefine_plane`

Moves the sketch to another plane or face and places it there.

A command of [Sketch commands › Texts in exported files](../topics/sketch-commands.md#texts-in-exported-files). Run as `{"cmd": "sketch.redefine_plane", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `sketch` | string |  |  | yes | The sketch (a planar sketch's uid) |
| `angle` | number or string | mm or rad |  | no | The turn on the plane; left out: kept: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `context` | string |  |  | no | As in sketch.create |
| `flip` | boolean |  |  | no | Flipped |
| `occurrence` | string |  |  | no | As in sketch.create |
| `offset` | number or string | mm or rad |  | no | The offset from the plane; left out: kept, a plain zero: none: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `origin` | string or object |  |  | no | Its origin on the plane, as sketch.create takes it, or "plane" for the plane's own; left out: kept on the same plane, dropped on another |
| `plane` | string or object |  |  | no | The new plane, as sketch.create takes it; the sketch's own when left out |
| `upright` | boolean |  | `false` | no | On a new plane: the frame that shows the design upright |
| `x` | number or string | mm or rad |  | no | The place along x; left out: kept: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `y` | number or string | mm or rad |  | no | The place along y; left out: kept: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |

## Example

```json
{
  "cmd": "sketch.redefine_plane",
  "offset": 5,
  "plane": "xz",
  "sketch": "F1"
}
```

## Result

Notes: the sketch moved to another plane or face and placed there, its 2D coordinates kept; a plane or origin made at or after the sketch, or one the sketch does not find, is refused and the document is unchanged; result `uid`, `name`, `plane`, `plane_link`, `placement`, `plane_changed`, `label`, `parameters`, `warnings`, `frame`, `origin`, and `failed_features`; one undo step `Redefine Plane of Sketch1` (see [Redefine Sketch Plane](../topics/sketch-commands.md#redefine-sketch-plane))

## Refusals and errors

- the sketch moved to another plane or face and placed there, its 2D coordinates kept; a plane or origin made at or after the sketch, or one the sketch does not find, is refused and the document is unchanged; result `uid`, `name`, `plane`, `plane_link`, `placement`, `plane_changed`, `label`, `parameters`, `warnings`, `frame`, `origin`, and `failed_features`; one undo step `Redefine Plane of Sketch1` (see [Redefine Sketch Plane](../topics/sketch-commands.md#redefine-sketch-plane))

## Also described in

- [Sketch commands › An upright sketch frame](../topics/sketch-commands.md#an-upright-sketch-frame)
- [Sketch commands › A sketch's origin on its plane](../topics/sketch-commands.md#a-sketchs-origin-on-its-plane)
- [Sketch commands › Redefine Sketch Plane](../topics/sketch-commands.md#redefine-sketch-plane)
- [Sketch commands › Sketches on cylindrical and conical faces](../topics/sketch-commands.md#sketches-on-cylindrical-and-conical-faces)
- [Sketch commands › Paste a sketch as a new sketch](../topics/sketch-commands.md#paste-a-sketch-as-a-new-sketch)
- [Projections › The face's outline in a sketch on a face](../topics/projections.md#the-faces-outline-in-a-sketch-on-a-face)
