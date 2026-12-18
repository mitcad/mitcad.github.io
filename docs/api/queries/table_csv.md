# `table_csv`

Gives a table as CSV.

A query of [Tables as CSV](../topics/tables-as-csv.md). Asked as `{"query": "table_csv", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` |  |  |  |  |  |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "name": "Screws",
  "query": "table_csv"
}
```

## Result

`csv`: the table as CSV, `rows`: its number of rows

## In the reference

The preview and the import answer:

```json
{"query": "table_csv", "name": "Screws"}
{"query": "table_csv_preview", "name": "Screws", "csv": "Size [Text];d [mm]\r\nM5;5\r\n"}
{"cmd": "import_table_csv", "name": "Screws", "csv": "Size [Text],d [mm]\r\nM5,5\r\n"}
```

## Also described in

- [Tables as CSV](../topics/tables-as-csv.md)
