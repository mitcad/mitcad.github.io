# `sketch.ellipse`

An ellipse, or with start and end an elliptical arc.

A command of [Sketch commands › Texts in exported files](../topics/sketch-commands.md#texts-in-exported-files). Run as `{"cmd": "sketch.ellipse", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `center` | string or array of number or string | mm |  | yes | Its centre: an existing point "p<n>", or [x, y] for a new point; a coordinate is a number (mm) or a text, an expression of parameters ("w", "w/2", "h + 3"), kept as a dimension from the sketch's origin so that the point follows the parameters (model_reference {"section": "Point coordinates as expressions"}) |
| `major` | string or array of number or string | mm |  | yes | The end of its major axis: an existing point "p<n>", or [x, y] for a new point; a coordinate is a number (mm) or a text, an expression of parameters ("w", "w/2", "h + 3"), kept as a dimension from the sketch's origin so that the point follows the parameters (model_reference {"section": "Point coordinates as expressions"}) |
| `minor_radius` | number | mm |  | yes | Its minor radius, mm |
| `sketch` | string |  |  | yes | The sketch (a planar sketch's uid) |
| `construction` | boolean |  | `false` | no | A construction ellipse |
| `end` | string or array of number or string | mm |  | no | An arc's end: an existing point "p<n>", or [x, y] for a new point; a coordinate is a number (mm) or a text, an expression of parameters ("w", "w/2", "h + 3"), kept as a dimension from the sketch's origin so that the point follows the parameters (model_reference {"section": "Point coordinates as expressions"}) |
| `start` | string or array of number or string | mm |  | no | An arc's start: an existing point "p<n>", or [x, y] for a new point; a coordinate is a number (mm) or a text, an expression of parameters ("w", "w/2", "h + 3"), kept as a dimension from the sketch's origin so that the point follows the parameters (model_reference {"section": "Point coordinates as expressions"}) |

## Example

```json
{
  "center": [
    0,
    0
  ],
  "cmd": "sketch.ellipse",
  "major": [
    20,
    0
  ],
  "minor_radius": 10,
  "sketch": "F1"
}
```

## Also described in

- [Point coordinates as expressions](../topics/point-coordinates-as-expressions.md)
