# `configuration_rows_csv`

Gives the rows of a closed configuration table as CSV.

A query of [Filling a closed table](../topics/filling-a-closed-table.md). Asked as `{"query": "configuration_rows_csv", …}`.

## Fields

none

## Example

```json
{
  "query": "configuration_rows_csv"
}
```

## Result

`csv`: the rows as CSV, `rows`: their number

## Refusals and errors

- **Add Option on a closed table with rows** is `set_configurations` with the option in `options` and every row's value of it (the application gives each row the parameter's current value, a parameter column keeps its rows' values): a closed table refuses an option that a row has no value of (`M3: no value for Color`).

## In the reference

The preview and the import answer:

```json
{"query": "configuration_rows_csv"}
{"query": "configuration_rows_csv_preview", "csv": "size,d [mm],k [mm]\r\nM3,3,1.86\r\n"}
{"cmd": "import_configuration_rows_csv", "csv": "size,d [mm],k [mm]\r\nM3,3,1.86\r\n"}
```

**Add Option on a closed table with rows** is `set_configurations` with the option in `options` and every row's value of it (the application gives each row the parameter's current value, a parameter column keeps its rows' values): a closed table refuses an option that a row has no value of (`M3: no value for Color`).

## Also described in

- [Filling a closed table](../topics/filling-a-closed-table.md)
