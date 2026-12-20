# `sketch.add_text`

A text whose glyphs bound profiles.

A command of [Sketch commands › Texts in exported files](../topics/sketch-commands.md#texts-in-exported-files). Run as `{"cmd": "sketch.add_text", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `height` | number or string | mm or rad |  | yes | Its height; a parameter or expression is followed: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `sketch` | string |  |  | yes | The sketch (a planar sketch's uid) |
| `align` | one of `left`, `center`, `right` |  |  | no | Horizontal alignment |
| `angle` | number or string | mm or rad |  | no | Its angle; a parameter or expression is followed: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `at` | array of number or string | mm |  | no | Where it starts (a text has no point there): [x, y], sketch coordinates; each a number in mm, or a parameter or expression ("w / 2") the text follows |
| `bold` | boolean |  | `false` | no | Bold |
| `cap_height` | boolean |  | `false` | no | height is the capitals' height |
| `fit_frame` | boolean |  | `false` | no | A text in a frame that would not fit it is laid out smaller until it does, never larger than its height |
| `flip_x` | boolean |  | `false` | no | Mirrored across |
| `flip_y` | boolean |  | `false` | no | Mirrored up and down |
| `font` | string |  |  | no | An installed font's family |
| `font_file` | string |  |  | no | A font file's path instead of font |
| `frame` | array or object |  |  | no | Instead of at: three point ids, or {"corner": [x, y], "diagonal": [x, y]} |
| `frame_margin` | number or string | mm or rad |  | no | A text in a frame: the space kept free inside each side of the frame, mm; a parameter or expression is followed: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `glyphs` | object |  |  | no | Stored outlines (as the sketch definition's texts) |
| `ink_top` | boolean |  | `false` | no | Top at the ink |
| `italic` | boolean |  | `false` | no | Italic |
| `line_spacing` | number or string | mm or rad |  | no | From one baseline to the next, mm; 0 for the font's; a parameter or expression is followed: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `no_kerning` | boolean |  | `false` | no | Without kerning |
| `path` | object |  |  | no | Along a curve |
| `pen_align` | boolean |  | `false` | no | Aligned by the pen |
| `spacing` | number or string | mm or rad |  | no | Extra letter spacing, percent (a plain number); a parameter or expression is followed: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `text` | string |  |  | no | The text; may be left out with value |
| `valign` | one of `baseline`, `bottom`, `middle`, `top` |  |  | no | Vertical alignment |
| `value` | number or string | mm or rad |  | no | A text parameter's name or a text expression the text follows: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `width_scale` | number or string | mm or rad |  | no | The characters' width, percent of the font's (default 100); a parameter or expression is followed: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `wrap` | boolean |  | `false` | no | Wrapped in its frame |

## Example

```json
{
  "at": [
    0,
    0
  ],
  "cmd": "sketch.add_text",
  "height": 5,
  "sketch": "F1",
  "text": "MitCad"
}
```

## Result

Notes: a text whose glyphs bound profiles; result `texts` [its id]; undo step `Add Text to Sketch1`; see [Sketch texts and QR codes](../topics/sketch-commands.md#sketch-texts-and-qr-codes)

## Refusals and errors

- `text` (may be left out with `value`), `height` (required), `at` (or `frame`; `at` is a position [x, y] only: a text has no point there), `angle`, `spacing` (percent) — `height`, `angle`, `spacing` and each coordinate of `at` a number or a parameter's name or an expression the text follows (see [Text numbers as parameters](../topics/sketch-commands.md#text-numbers-as-parameters)) — `font`, `bold`, `italic`, `align` (`left`, `center`, `right`), `valign` (`baseline`, `bottom`, `middle`, `top`), `frame` (three point ids, or `{"corner": [x, y], "diagonal": [x, y]}`: a new construction rectangle, turned by `angle`), `path` (`{"curve", "valign", "above", "fit"}`, see [Text on a path across the curve](../topics/sketch-commands.md#text-on-a-path-across-the-curve)), `flip_x`, `flip_y`, `cap_height`, `wrap`, `line_spacing` (mm), `width_scale` (percent, default 100) and `frame_margin` (mm) — each a number or a parameter or expression the text follows —, `fit_frame`, `pen_align`, `ink_top`, `no_kerning`, `glyphs` (stored outlines, see the sketch definition's `texts`), `font_file` (a font file's path instead of `font`: the file's family becomes `font`, its outlines of the text are stored; a file that cannot be read or is not a font is refused), `value` (a text parameter's name or a text expression the text follows, [Text parameters](../topics/parameters.md#text-parameters))

## Also described in

- [Parameters › Text parameters](../topics/parameters.md#text-parameters)
- [Feature definitions › sketch › Texts of a sketch](../topics/feature-definitions.md#texts-of-a-sketch)
- [Sketch commands › Sketch texts and QR codes](../topics/sketch-commands.md#sketch-texts-and-qr-codes)
- [Sketch commands › Sketch texts and QR codes › Text numbers as parameters](../topics/sketch-commands.md#text-numbers-as-parameters)
- [Sketch commands › Sketch texts and QR codes › Text on a path across the curve](../topics/sketch-commands.md#text-on-a-path-across-the-curve)
