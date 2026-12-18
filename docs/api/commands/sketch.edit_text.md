# `sketch.edit_text`

Changes a text; the fields left out stay.

A command of [Sketch commands](../topics/sketch-commands.md). Run as `{"cmd": "sketch.edit_text", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `id` | string |  |  | yes | The text (t<n>) |
| `sketch` | string |  |  | yes | The sketch (a planar sketch's uid) |
| `align` | one of `left`, `center`, `right` |  |  | no | Horizontal alignment |
| `angle` | number or string | mm or rad |  | no | Its angle; a parameter or expression is followed, a number replaces one: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `at` | array of number or string | mm |  | no | Where it starts: [x, y], sketch coordinates; each a number in mm, or a parameter or expression ("w / 2") the text follows |
| `bold` | boolean |  |  | no |  |
| `cap_height` | boolean |  |  | no |  |
| `flip_x` | boolean |  |  | no |  |
| `flip_y` | boolean |  |  | no |  |
| `font` | string |  |  | no | An installed font's family |
| `font_file` | string |  |  | no | A font file's path; "" leaves the file for font |
| `height` | number or string | mm or rad |  | no | Its height; a parameter or expression is followed, a number replaces one: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `ink_top` | boolean |  |  | no |  |
| `italic` | boolean |  |  | no |  |
| `line_spacing` | number |  |  | no | Line spacing |
| `no_kerning` | boolean |  |  | no |  |
| `path` | object |  |  | no | Along a curve: {"curve", "above", "fit"} |
| `pen_align` | boolean |  |  | no |  |
| `spacing` | number or string | mm or rad |  | no | Extra letter spacing, percent (a plain number); a parameter or expression is followed, a number replaces one: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `text` | string |  |  | no | Its new text |
| `valign` | one of `baseline`, `bottom`, `middle`, `top` |  |  | no | Vertical alignment |
| `value` | number or string | mm or rad |  | no | A text parameter or expression to follow; "" stops it following one: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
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

Notes: a new `text`, `font`, `bold` or `italic` drops the text's stored `glyphs`; for a text in a font file it stores the file's outlines again (refused when the file is not there, or when its path came with the design and no `font_file` is given), and another `font` leaves the file

## Refusals and errors

- a new `text`, `font`, `bold` or `italic` drops the text's stored `glyphs`; for a text in a font file it stores the file's outlines again (refused when the file is not there, or when its path came with the design and no `font_file` is given), and another `font` leaves the file

## Also described in

- [Feature definitions › sketch](../topics/feature-definitions.md#sketch)
- [Sketch text numbers as parameters](../topics/sketch-text-numbers-as-parameters.md)
- [Text parameters](../topics/text-parameters.md)
