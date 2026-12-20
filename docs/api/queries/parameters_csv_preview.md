# `parameters_csv_preview`

Tells what importing a CSV table of parameters would do, without changing anything.

A query of [Parameter commands and queries › Parameters as CSV](../topics/parameter-commands-and-queries.md#parameters-as-csv). Asked as `{"query": "parameters_csv_preview", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `csv` |  |  |  |  |  |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "csv": "name,expression,comment\r\nwidth,40 mm,the plate's width\r\n",
  "query": "parameters_csv_preview"
}
```

## Result

what `import_parameters_csv` would do (the answer below); nothing changes
