# `tables`

Lists the design's tables with their columns and rows, the parameters that use them and their problems.

A query of [Tables](../topics/tables.md). Asked as `{"query": "tables", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` |  |  |  | no | (optional: only that table) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

The reference has no example of it.

## Result

`tables`: each with `name`, `comment`, `columns`, `rows`, `used_by` (the parameters that use it), `problems` (first cells more than one row has: lookups find the first)

## In the reference

The other queries:

- `formula_help`: `tables`, each table's `name` and `columns` (`name`, `unit`), for completion.
- `diff`: a `tables` section (the "Tables" lines of the text), by name: tables added, deleted, renamed (the same content under another name), and changed ones by their comment, columns (`column Pitch added`, `column dk mm -> in`) and rows (`table Screws row 3 (M5): dk 8.5 mm -> 8.7 mm`); rows are matched by their first cell when it tells them apart.

## Also described in

- [Configurations and tables](../topics/configurations-and-tables.md)
- [Tables](../topics/tables.md)
