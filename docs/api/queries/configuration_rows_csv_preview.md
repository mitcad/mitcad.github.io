# `configuration_rows_csv_preview`

Tells what importing CSV rows into a closed configuration table would do, without changing anything.

A query of [Configurations: options, rows and rules › Filling a closed table](../topics/configurations-options-rows-and-rules.md#filling-a-closed-table). Asked as `{"query": "configuration_rows_csv_preview", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `csv` |  |  |  |  |  |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "csv": "size,d [mm],k [mm]\r\nM3,3,1.86\r\n",
  "query": "configuration_rows_csv_preview"
}
```

## Result

what `import_configuration_rows_csv` would do (the answer below); nothing changes

## In the reference

```json
{"query": "configuration_rows_csv"}
{"query": "configuration_rows_csv_preview", "csv": "size,d [mm],k [mm]\r\nM3,3,1.86\r\n"}
{"cmd": "import_configuration_rows_csv", "csv": "size,d [mm],k [mm]\r\nM3,3,1.86\r\n"}
```

The file is read as a table CSV is ([Tables as CSV](../topics/tables.md#tables-as-csv): UTF-8, RFC 4180 quoting, semicolons, units in the header's brackets, decimal commas, inferred columns, free names, at most 10 000 rows and 100 columns).

## Also described in

- [Configurations: options, rows and rules › Filling a closed table](../topics/configurations-options-rows-and-rules.md#filling-a-closed-table)
