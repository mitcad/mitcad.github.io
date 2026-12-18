# `sketch.add_text`

A text whose glyphs bound profiles.

A command of [Sketch commands](../topics/sketch-commands.md). Run as `{"cmd": "sketch.add_text", …}`.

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
| `flip_x` | boolean |  | `false` | no | Mirrored across |
| `flip_y` | boolean |  | `false` | no | Mirrored up and down |
| `font` | string |  |  | no | An installed font's family |
| `font_file` | string |  |  | no | A font file's path instead of font |
| `frame` | array or object |  |  | no | Instead of at: three point ids, or {"corner": [x, y], "diagonal": [x, y]} |
| `glyphs` | object |  |  | no | Stored outlines (as the sketch definition's texts) |
| `ink_top` | boolean |  | `false` | no | Top at the ink |
| `italic` | boolean |  | `false` | no | Italic |
| `line_spacing` | number |  |  | no | Line spacing |
| `no_kerning` | boolean |  | `false` | no | Without kerning |
| `path` | object |  |  | no | Along a curve: {"curve", "above", "fit"} |
| `pen_align` | boolean |  | `false` | no | Aligned by the pen |
| `spacing` | number or string | mm or rad |  | no | Extra letter spacing, percent (a plain number); a parameter or expression is followed: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `text` | string |  |  | no | The text; may be left out with value |
| `valign` | one of `baseline`, `bottom`, `middle`, `top` |  |  | no | Vertical alignment |
| `value` | number or string | mm or rad |  | no | A text parameter's name or a text expression the text follows: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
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

Notes: the glyphs bound profiles

## Refusals and errors

- `text`, `at` (or `frame`; `at` is a position [x, y] only: a text has no point there; each coordinate, `height`, `angle` and `spacing` a number or a parameter or expression the text follows, Sketch text numbers as parameters), `height`, `angle`, `font`, `bold`, `italic`, `align`, `valign`, `spacing`, `frame` (three point ids, or `{"corner": [x, y], "diagonal": [x, y]}`: a new construction rectangle, turned by `angle`), `path`, `flip_x`, `flip_y`, `cap_height`, `wrap`, `line_spacing`, `pen_align`, `ink_top`, `no_kerning`, `glyphs` (stored outlines, see the sketch definition's `texts`), `font_file` (a font file's path instead of `font`, the file's family becomes `font`, its outlines of the text are stored; a file that cannot be read or is not a font is refused), `value` (a text parameter's name or a text expression the text follows, Text parameters; `text` may then be left out)

## Also described in

- [Feature definitions › sketch](../topics/feature-definitions.md#sketch)
- [Sketch text numbers as parameters](../topics/sketch-text-numbers-as-parameters.md)
- [Text parameters](../topics/text-parameters.md)
