# `sketch.redefine_plane`

Moves the sketch to another plane or face and places it there.

A command of [Sketch commands](../topics/sketch-commands.md). Run as `{"cmd": "sketch.redefine_plane", …}`.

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

Notes: the sketch moved to another plane or face and placed there; a plane after the sketch is refused; undo step `Redefine Plane of Sketch1` (see Redefine Sketch Plane)

## Refusals and errors

- the sketch moved to another plane or face and placed there; a plane after the sketch is refused; undo step `Redefine Plane of Sketch1` (see Redefine Sketch Plane)

## Also described in

- [Sketch commands › The face's outline in a sketch on a face](../topics/sketch-commands.md#the-faces-outline-in-a-sketch-on-a-face)
- [Sketch commands › An upright sketch frame](../topics/sketch-commands.md#an-upright-sketch-frame)
- [Sketch commands › Sketches on cylindrical and conical faces](../topics/sketch-commands.md#sketches-on-cylindrical-and-conical-faces)
- [A sketch's origin on its plane](../topics/a-sketchs-origin-on-its-plane.md)
- [Redefine Sketch Plane](../topics/redefine-sketch-plane.md)
- [Paste a sketch as a new sketch](../topics/paste-a-sketch-as-a-new-sketch.md)
