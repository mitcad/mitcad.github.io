# `drafting_page_setup`

Sets how a sheet of a drawing plots in Export Drawing's PDF and SVG and in printing, in one undo step: the defaults back first (reset), then a page setup of the drawing's file (from), then the fields given.

A command of [2D drafting › Plotting › `drafting_page_setup`](../topics/2d-drafting.md#drafting_page_setup). Run as `{"cmd": "drafting_page_setup", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing, by id (D1) or name |
| `sheet` | integer |  |  | yes | The sheet (from 0) |
| `display_plot_styles` | boolean |  |  | no | The sheet shown on the screen as it plots, with its plot style table |
| `fit` | boolean |  |  | no | Scaled to fit the paper; off: at 1:1, centered |
| `from` | string |  |  | no | A page setup of the drawing's file, by name (the drafting_plot_setup query lists them) |
| `lineweights` | boolean |  |  | no | Plot the objects' line weights; off: every line the thinnest |
| `orientation` | one of `landscape`, `portrait` |  |  | no | A named paper's orientation (landscape by default) |
| `paper` | one of `A4`, `A3`, `A2`, `A1`, `A0`, `ANSI_A`, `ANSI_B`, `ANSI_C`, `ANSI_D`, `ANSI_E` or object | mm |  | no | The paper: a named size, or {"width", "height"} in mm |
| `plot_styles` | boolean |  |  | no | Plot with the plot style table's colors and line weights |
| `quarter_turns` | integer |  |  | no | Quarter turns counterclockwise on the paper |
| `reset` | boolean |  |  | no | The defaults back first: no plot style table, line weights plotted, a paper of the sheet's size at 1:1 |
| `scale_lineweights` | boolean |  |  | no | Scale line weights with a plot fitted to its paper |
| `style_table` | string |  |  | no | A plot style table by file name (monochrome.ctb, grayscale.ctb or one loaded into the drawing); empty for none |

## Example

```json
{
  "cmd": "drafting_page_setup",
  "drawing": "D1",
  "sheet": 0,
  "style_table": "monochrome.ctb"
}
```

```json
{
  "cmd": "drafting_page_setup",
  "drawing": "D1",
  "fit": true,
  "orientation": "portrait",
  "paper": "A4",
  "quarter_turns": 1,
  "sheet": 0
}
```

## Result

drawing, sheet, settings (style_table, plot_styles, lineweights, scale_lineweights, paper, fit, quarter_turns, page_setup), warnings.

## Refusals and errors

- In order: `reset` puts the defaults back (no table, line weights plotted, the sheet's size at 1:1); `from` takes a page setup of the drawing's file by name (case aside); then the fields given: `style_table` (empty for none; refused for a table the drawing lacks: load it first), `plot_styles`, `lineweights`, `scale_lineweights`, `paper` (a named size or `{"width", "height"}` in millimeters, as `add_drawing`'s `size`; `orientation`, landscape by default, for a named one), `fit`, `quarter_turns`.

## In the reference

```json
{"cmd": "drafting_page_setup", "drawing": "D1", "sheet": 0, "style_table": "monochrome.ctb",
 "paper": "A4", "orientation": "portrait", "fit": true, "quarter_turns": 1}
```

- In order: `reset` puts the defaults back (no table, line weights plotted, the sheet's size at 1:1); `from` takes a page setup of the drawing's file by name (case aside); then the fields given: `style_table` (empty for none; refused for a table the drawing lacks: load it first), `plot_styles`, `lineweights`, `scale_lineweights`, `paper` (a named size or `{"width", "height"}` in millimeters, as `add_drawing`'s `size`; `orientation`, landscape by default, for a named one), `fit`, `quarter_turns`. One undo step.
- A table whose kind does not fit the drawing's plot style mode is a warning in words.
- Answer: `drawing`, `sheet`, `settings` (`style_table`, `plot_styles`, `lineweights`, `scale_lineweights`, `paper` with `name`, `width` and `height` or null, `fit`, `quarter_turns`, `page_setup`: the page setup it was taken from), `warnings`.

## Also described in

- [2D drafting › Plotting › `drafting_plot_setup`](../topics/2d-drafting.md#drafting_plot_setup)
