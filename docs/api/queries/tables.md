# `tables`

Lists the design's tables with their columns and rows, the parameters that use them and their problems.

A query of [Tables](../topics/tables.md). Asked as `{"query": "tables", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` |  |  |  | no | (optional: only that table) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "name": "Screws",
  "query": "tables"
}
```

## Result

`tables`: each with `name`, `comment`, `columns`, `rows`, `used_by` (the parameters that use it, also by a column as their allowed values), `problems` (first cells more than one row has: lookups find the first)

## In the reference

The other queries:

- `formula_help`: `tables`, each table's `name` and `columns` (`name`, `unit`), for completion.
- `diff`: a `tables` section (the "Tables" lines of the text), by name: tables added, deleted, renamed (the same content under another name), and changed ones by their comment, columns (`column Pitch added`, `column dk mm -> in`) and rows (`table Screws row 3 (M5): dk 8.5 mm -> 8.7 mm`); rows are matched by their first cell when it tells them apart.

## Also described in

- [Parameters › Formula assistance](../topics/parameters.md#formula-assistance)
- [Tables](../topics/tables.md)
- [Configurations: options, rows and rules › Configurations and tables](../topics/configurations-options-rows-and-rules.md#configurations-and-tables)
- [Flow data of components](../topics/flow-data-of-components.md)
- [2D drafting › Plotting › `drafting_plot_style_table`](../topics/2d-drafting.md#drafting_plot_style_table)
- [2D drafting › Plotting › `drafting_plot_setup`](../topics/2d-drafting.md#drafting_plot_setup)
- [2D drafting › Plot style tables and named plot styles › `drafting_plot_style_mode`](../topics/2d-drafting.md#drafting_plot_style_mode)
