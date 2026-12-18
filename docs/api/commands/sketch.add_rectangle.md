# `sketch.add_rectangle`

A dimensioned rectangle: a fixed first corner, horizontal and vertical sides, width and height dimensions.

A command of [Sketch commands › Texts in exported files](../topics/sketch-commands.md#texts-in-exported-files). Run as `{"cmd": "sketch.add_rectangle", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `corner` | array of number | mm |  | yes | The first corner, a new fixed point: [x, y] in mm, sketch coordinates (numbers only) |
| `height` | number or string | mm or rad |  | yes | The height: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `sketch` | string |  |  | yes | The sketch (a planar sketch's uid) |
| `width` | number or string | mm or rad |  | yes | The width: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |

## Example

```json
{
  "cmd": "sketch.add_rectangle",
  "corner": [
    0,
    0
  ],
  "height": 20,
  "sketch": "F1",
  "width": "w"
}
```

## Result

Notes: a dimensioned rectangle: fixed first corner, horizontal and vertical constraints, `width` and `height` dimensions; result also `curves`, `region`

## Also described in

- [Identities and names](../topics/identities-and-names.md)
