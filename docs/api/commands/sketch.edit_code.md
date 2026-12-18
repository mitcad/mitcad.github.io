# `sketch.edit_code`

Changes a QR code.

A command of [Sketch commands › Texts in exported files](../topics/sketch-commands.md#texts-in-exported-files). Run as `{"cmd": "sketch.edit_code", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `id` | string |  |  | yes | The code (t<n>) |
| `sketch` | string |  |  | yes | The sketch (a planar sketch's uid) |
| `angle` | number | rad |  | no | Its angle, radians |
| `at` | array of number or string | mm |  | no | Its lower left corner: [x, y], sketch coordinates; each a number in mm, or a parameter or expression ("w / 2") the text follows |
| `ecc` | one of `L`, `M`, `Q`, `H` |  |  | no | The error correction level |
| `module` | number or string | mm or rad |  | no | A module's size; a parameter or expression is followed, a number replaces one: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `text` | string |  |  | no | The content |

## Example

```json
{
  "cmd": "sketch.edit_code",
  "ecc": "H",
  "id": "t5",
  "sketch": "F1"
}
```

## Result

Notes: undo step `Edit QR Code in Sketch1`; refused as `sketch.add_code`

## Refusals and errors

- undo step `Edit QR Code in Sketch1`; refused as `sketch.add_code`

## Also described in

- [Sketch commands › Sketch texts and QR codes](../topics/sketch-commands.md#sketch-texts-and-qr-codes)
- [Sketch commands › Sketch texts and QR codes › Text numbers as parameters](../topics/sketch-commands.md#text-numbers-as-parameters)
- [Sketch commands › Sketch texts and QR codes › QR codes](../topics/sketch-commands.md#qr-codes)
