# `sketch.add_circle`

A circle with a fixed centre and a diameter dimension.

A command of [Sketch commands › Texts in exported files](../topics/sketch-commands.md#texts-in-exported-files). Run as `{"cmd": "sketch.add_circle", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `center` | array of number | mm |  | yes | The centre, a new fixed point: [x, y] in mm, sketch coordinates (numbers only) |
| `diameter` | number or string | mm or rad |  | yes | The diameter: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `sketch` | string |  |  | yes | The sketch (a planar sketch's uid) |

## Example

```json
{
  "center": [
    0,
    0
  ],
  "cmd": "sketch.add_circle",
  "diameter": 10,
  "sketch": "F1"
}
```

## Result

Notes: fixed centre and a diameter dimension; result also `curves`, `region`
