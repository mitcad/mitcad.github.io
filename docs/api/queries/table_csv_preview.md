# `table_csv_preview`

Tells what importing CSV into a table would do, without changing anything.

A query of [Tables as CSV](../topics/tables-as-csv.md). Asked as `{"query": "table_csv_preview", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` |  |  |  |  |  |
| `csv` |  |  |  |  |  |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "csv": "Size [Text];d [mm]\r\nM5;5\r\n",
  "name": "Screws",
  "query": "table_csv_preview"
}
```

## Result

what `import_table_csv` would do; nothing changes

## In the reference

The preview and the import answer:

```json
{"query": "table_csv", "name": "Screws"}
{"query": "table_csv_preview", "name": "Screws", "csv": "Size [Text];d [mm]\r\nM5;5\r\n"}
{"cmd": "import_table_csv", "name": "Screws", "csv": "Size [Text],d [mm]\r\nM5,5\r\n"}
```

## Also described in

- [Tables as CSV](../topics/tables-as-csv.md)
