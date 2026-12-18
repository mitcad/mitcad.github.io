# `import_configuration_rows_csv`

Imports the configuration table's rows from CSV text.

A command of [Filling a closed table](../topics/filling-a-closed-table.md). Run as `{"cmd": "import_configuration_rows_csv", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `csv` | string |  |  | yes | The CSV text, read as a table CSV: the first column of values is the key option; Name, Designation, Part Number and Supplier URL fill the rows' fields |

## Example

```json
{
  "cmd": "import_configuration_rows_csv",
  "csv": "size,d [mm],k [mm]\r\nM3,3,1.86\r\n"
}
```

## Result

what it did (as the configuration_rows_csv_preview query), moves.

what it did, as the preview, and `moves` (the cascade's, as `generate_configuration_rows`'s; empty when nothing changed); one undo step `Import Configuration Rows`, none when the table is already as the file has it; nothing recomputed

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
