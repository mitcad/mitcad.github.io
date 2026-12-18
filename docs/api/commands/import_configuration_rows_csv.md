# `import_configuration_rows_csv`

Imports the configuration table's rows from CSV text.

A command of [Configurations: options, rows and rules › Filling a closed table](../topics/configurations-options-rows-and-rules.md#filling-a-closed-table). Run as `{"cmd": "import_configuration_rows_csv", …}`.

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

## In the reference

```json
{"query": "configuration_rows_csv"}
{"query": "configuration_rows_csv_preview", "csv": "size,d [mm],k [mm]\r\nM3,3,1.86\r\n"}
{"cmd": "import_configuration_rows_csv", "csv": "size,d [mm],k [mm]\r\nM3,3,1.86\r\n"}
```

The file is read as a table CSV is ([Tables as CSV](../topics/tables.md#tables-as-csv): UTF-8, RFC 4180 quoting, semicolons, units in the header's brackets, decimal commas, inferred columns, free names, at most 10 000 rows and 100 columns).

## Also described in

- [Configurations: options, rows and rules › Filling a closed table](../topics/configurations-options-rows-and-rules.md#filling-a-closed-table)
