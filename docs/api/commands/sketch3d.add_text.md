# `sketch3d.add_text`

A plane-bound text.

A command of [3D sketches: `spatial_sketch` and `sketch3d` › Plane-bound shapes of 3D sketches](../topics/3d-sketches-spatial_sketch-and-sketch3d.md#plane-bound-shapes-of-3d-sketches). Run as `{"cmd": "sketch3d.add_text", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `at` | array of number |  |  | yes | Its anchor (a text has no point there): [x, y, z] in the sketch's frame (numbers only) |
| `height` | number | mm |  | yes | Its height, mm |
| `plane` | one of `xy`, `yz`, `zx` or object |  |  | yes | The plane the shape lies on, through its first point given: a frame plane (xy, yz or zx), or a rotated plane {"x": [x, y, z], "normal": [x, y, z]} |
| `sketch` | string |  |  | yes | The 3D sketch (its uid) |
| `text` | string |  |  | yes | The text |
| `align` | one of `left`, `center`, `right` |  |  | no | Horizontal alignment |
| `angle` | number | rad |  | no | Its angle, radians |
| `bold` | boolean |  | `false` | no | Bold |
| `font` | string |  |  | no | An installed font's family |
| `frame` | array of number |  |  | no | The frame's opposite corner: a text in a frame: [x, y, z] in the sketch's frame (numbers only) |
| `italic` | boolean |  | `false` | no | Italic |
| `valign` | one of `baseline`, `bottom`, `middle`, `top` |  |  | no | Vertical alignment |

## Example

```json
{
  "at": [
    0,
    0,
    0
  ],
  "cmd": "sketch3d.add_text",
  "height": 5,
  "plane": "xy",
  "sketch": "F1",
  "text": "A"
}
```

## Result

`made` [`t5`], `texts`

## Also described in

- [QR code module size and corner as parameters](../topics/qr-code-module-size-and-corner-as-parameters.md)
