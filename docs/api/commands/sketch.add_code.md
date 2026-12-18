# `sketch.add_code`

A QR code of a text.

A command of [Sketch commands](../topics/sketch-commands.md). Run as `{"cmd": "sketch.add_code", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `sketch` | string |  |  | yes | The sketch (a planar sketch's uid) |
| `text` | string |  |  | yes | The content |
| `angle` | number | rad |  | no | Its angle, radians |
| `at` | array of number or string | mm |  | no | Its lower left corner; default [0, 0]: [x, y], sketch coordinates; each a number in mm, or a parameter or expression ("w / 2") the text follows |
| `ecc` | one of `L`, `M`, `Q`, `H` |  | `M` | no | The error correction level |
| `kind` | one of `qr` |  |  | no | The code |
| `module` | number or string | mm or rad |  | no | A module's size, default 1 mm; a parameter or expression is followed: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |

## Example

```json
{
  "cmd": "sketch.add_code",
  "module": 0.8,
  "sketch": "F1",
  "text": "https://example.org"
}
```

## Result

Notes: a text with `code` (see the sketch definition's `texts`), `texts` [its id]; undo step `Add QR Code to Sketch1`; a content no QR code holds (too long for the level) or a module of no size is refused

## Refusals and errors

- a text with `code` (see the sketch definition's `texts`), `texts` [its id]; undo step `Add QR Code to Sketch1`; a content no QR code holds (too long for the level) or a module of no size is refused

## Also described in

- [Sketch text numbers as parameters](../topics/sketch-text-numbers-as-parameters.md)
- [QR code module size and corner as parameters](../topics/qr-code-module-size-and-corner-as-parameters.md)
