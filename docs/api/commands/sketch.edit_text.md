# `sketch.edit_text`

Changes a text; the fields left out stay.

A command of [Sketch commands › Texts in exported files](../topics/sketch-commands.md#texts-in-exported-files). Run as `{"cmd": "sketch.edit_text", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `id` | string |  |  | yes | The text (t<n>) |
| `sketch` | string |  |  | yes | The sketch (a planar sketch's uid) |
| `align` | one of `left`, `center`, `right` |  |  | no | Horizontal alignment |
| `angle` | number or string | mm or rad |  | no | Its angle; a parameter or expression is followed, a number replaces one. A text in a frame: turns the frame about its corner (the value of a driving angle dimension on the frame's side changes): a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `at` | array of number or string | mm |  | no | Where it starts: [x, y], sketch coordinates; each a number in mm, or a parameter or expression ("w / 2") the text follows |
| `bold` | boolean |  |  | no |  |
| `cap_height` | boolean |  |  | no |  |
| `fit_frame` | boolean |  |  | no | Laid out smaller where it would not fit its frame |
| `flip_x` | boolean |  |  | no |  |
| `flip_y` | boolean |  |  | no |  |
| `font` | string |  |  | no | An installed font's family |
| `font_file` | string |  |  | no | A font file's path; "" leaves the file for font |
| `frame_margin` | number or string | mm or rad |  | no | A text in a frame: the space kept free inside each side of the frame, mm; a parameter or expression is followed, a number replaces one: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `height` | number or string | mm or rad |  | no | Its height; a parameter or expression is followed, a number replaces one: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `ink_top` | boolean |  |  | no |  |
| `italic` | boolean |  |  | no |  |
| `line_spacing` | number or string | mm or rad |  | no | From one baseline to the next, mm; 0 for the font's; a parameter or expression is followed, a number replaces one: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `no_kerning` | boolean |  |  | no |  |
| `path` | object |  |  | no | Along a curve |
| `pen_align` | boolean |  |  | no |  |
| `spacing` | number or string | mm or rad |  | no | Extra letter spacing, percent (a plain number); a parameter or expression is followed, a number replaces one: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `text` | string |  |  | no | Its new text |
| `valign` | one of `baseline`, `bottom`, `middle`, `top` |  |  | no | Vertical alignment |
| `value` | number or string | mm or rad |  | no | A text parameter or expression to follow; "" stops it following one: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `width_scale` | number or string | mm or rad |  | no | The characters' width, percent of the font's; a parameter or expression is followed, a number replaces one: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `wrap` | boolean |  |  | no |  |

## Example

```json
{
  "bold": true,
  "cmd": "sketch.edit_text",
  "id": "t5",
  "sketch": "F1",
  "text": "v2"
}
```

## Result

Notes: the fields left out stay; a new `text`, `font`, `bold` or `italic` drops the text's stored `glyphs`; for a text in a font file it stores the file's outlines again (refused when the file is not there, or when its path came with the design and no `font_file` is given), and another `font` leaves the file; see [Sketch texts and QR codes](../topics/sketch-commands.md#sketch-texts-and-qr-codes)

## Refusals and errors

- the fields left out stay; a new `text`, `font`, `bold` or `italic` drops the text's stored `glyphs`; for a text in a font file it stores the file's outlines again (refused when the file is not there, or when its path came with the design and no `font_file` is given), and another `font` leaves the file; see [Sketch texts and QR codes](../topics/sketch-commands.md#sketch-texts-and-qr-codes)

## Also described in

- [Parameters › Text parameters](../topics/parameters.md#text-parameters)
- [Feature definitions › sketch › Texts of a sketch](../topics/feature-definitions.md#texts-of-a-sketch)
- [Sketch commands › Sketch texts and QR codes](../topics/sketch-commands.md#sketch-texts-and-qr-codes)
- [Sketch commands › Sketch texts and QR codes › Text numbers as parameters](../topics/sketch-commands.md#text-numbers-as-parameters)
- [Sketch commands › Sketch texts and QR codes › Text on a path across the curve](../topics/sketch-commands.md#text-on-a-path-across-the-curve)
