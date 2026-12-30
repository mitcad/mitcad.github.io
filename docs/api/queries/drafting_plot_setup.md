# `drafting_plot_setup`

Gives each sheet's plot settings (plot style table, plot styles, line weights, paper, fit, quarter turns, display) with its paper, the file's page setups, the plot style tables, whether plot styles are color-dependent, the named styles and the current one; with table, that table's styles.

A query of [2D drafting › Plotting › `drafting_plot_setup`](../topics/2d-drafting.md#drafting_plot_setup). Asked as `{"query": "drafting_plot_setup", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "drawing": "D1",
  "query": "drafting_plot_setup",
  "sheet": 0
}
```

## In the reference

```json
{"query": "drafting_plot_setup", "drawing": "D1", "sheet": 0}
```

- `sheet` (from 0): that sheet, else every sheet. Answer: `drawing`, `sheets` (each `sheet`, `settings` as `drafting_page_setup` answers them, `page`: the paper's `width` and `height` and the `scale` the sheet is plotted at), `page_setups` (the file's: `name`, `source`: `named` or `layout`, `device`, `paper`, `margins`, `style_table`, `plot_styles`, `lineweights`, `scale_lineweights`, `fit`, `quarter_turns`), `tables` (the drawing's own, then MitCad's), and `color_dependent` (the drawing's plot style mode).

## Also described in

- [2D drafting › Plotting › `drafting_plot_style_table`](../topics/2d-drafting.md#drafting_plot_style_table)
