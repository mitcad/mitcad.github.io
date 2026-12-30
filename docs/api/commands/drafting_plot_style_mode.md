# `drafting_plot_style_mode`

Converts a drawing's plot styles, in one undo step. To named: through a color-dependent table, whose colors become named styles (Color_1 to Color_255) in a named table of its name's stem (.stb) that the drawing gets; each layer and each object of a color of its own takes the style of its color, and the sheets plotting with a color-dependent table take the named one. To color: every named style dropped (by layer again), the sheets plotting with a named table take table (none when left out).

A command of [2D drafting › Plot style tables and named plot styles › `drafting_plot_style_mode`](../topics/2d-drafting.md#drafting_plot_style_mode). Run as `{"cmd": "drafting_plot_style_mode", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing, by id (D1) or name |
| `mode` | one of `named`, `color` |  |  | yes | named or color (color-dependent) |
| `table` | string |  |  | no | A color-dependent table (.ctb) by file name: to named, the one whose colors become the styles; to color, the one the sheets take |

## Example

```json
{
  "cmd": "drafting_plot_style_mode",
  "drawing": "D1",
  "mode": "named",
  "table": "monochrome.ctb"
}
```

```json
{
  "cmd": "drafting_plot_style_mode",
  "drawing": "D1",
  "mode": "color"
}
```

## Result

drawing, color_dependent, table, layers, entities, sheets, tables.

## Refusals and errors

- Refused, in words, for a drawing in the mode already.

## In the reference

```json
{"cmd": "drafting_plot_style_mode", "drawing": "D1", "mode": "named", "table": "monochrome.ctb"}
```

- `mode` `named`: through the color-dependent table `table` (required), whose colors become named styles in a named table of its name's stem (`monochrome.stb`) that the drawing gets; each layer and each entity of a color of its own (a true color by its nearest index) takes the style of its color, and the sheets plotting with a color-dependent table take the named one.
- `mode` `color`: every layer's and entity's named style dropped (by layer again), the current plot style by layer, and the sheets plotting with a named table take `table` (a `.ctb`; none when left out).
- Refused, in words, for a drawing in the mode already. One undo step. Answer: `drawing`, `color_dependent`, `table` (the named table made), `layers`, `entities`, `sheets` (how many changed), `tables`.
