# `configuration_rows_csv_preview`

Tells what importing CSV rows into a closed configuration table would do, without changing anything.

A query of [Filling a closed table](../topics/filling-a-closed-table.md). Asked as `{"query": "configuration_rows_csv_preview", …}`.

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

what `import_configuration_rows_csv` would do; nothing changes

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
