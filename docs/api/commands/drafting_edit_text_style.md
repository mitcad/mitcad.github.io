# `drafting_edit_text_style`

Changes a text style of a drawing's 2D drafting in one undo step: the fields given, checked all first. Standard keeps its name. A single-line text copies the width factor and oblique angle when written; a multiline text takes them when drawn.

A command of [2D drafting › Texts, multileaders, tables and text styles › `drafting_edit_text_style`](../topics/2d-drafting.md#drafting_edit_text_style). Run as `{"cmd": "drafting_edit_text_style", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing, by id (D1) or name |
| `style` | string |  |  | yes | The style, by name (any case) or handle |
| `backwards` | boolean |  |  | no | Mirrored left to right |
| `big_font` | string |  |  | no | A shape font's big font file |
| `current` | boolean |  |  | no | Make it the current text style, the one new texts are written in |
| `font` | string |  |  | no | A font file (.ttf, .otf, .shx) or an installed family; empty for the sheets' font |
| `height` | number |  |  | no | Its fixed height in the drawing's unit; 0 lets each text give its own |
| `name` | string |  |  | no | A new name |
| `oblique` | number | rad |  | no | The letters' slant in radians, at most 85° either way |
| `upside_down` | boolean |  |  | no | Mirrored top to bottom |
| `width_factor` | number |  |  | no | The letters' width, 1 as the font has it |

## Example

```json
{
  "cmd": "drafting_edit_text_style",
  "drawing": "D1",
  "font": "DejaVu Sans",
  "height": 3.5,
  "style": "Notes",
  "width_factor": 0.8
}
```

## Result

drawing, style.

## In the reference

```json
{"cmd": "drafting_edit_text_style", "drawing": "D1", "style": "Notes",
 "font": "DejaVu Sans", "height": 3.5, "width_factor": 0.8, "oblique": 0.26}
```

- `style` by name or handle; `name`, `font`, `big_font`, `height` (0 or more), `width_factor` (above 0, at most 100), `oblique` (radians, at most 85° either way), `backwards`, `upside_down`, `current`: those given, checked all first.
- One undo step, `Edit text style Notes of Drawing1`. Answer: `drawing`, `style`.
