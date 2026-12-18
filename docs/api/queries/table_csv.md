# `table_csv`

Gives a table as CSV.

A query of [Tables › Tables as CSV](../topics/tables.md#tables-as-csv). Asked as `{"query": "table_csv", …}`.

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

```json
{"query": "table_csv", "name": "Screws"}
{"query": "table_csv_preview", "name": "Screws", "csv": "Size [Text];d [mm]\r\nM5;5\r\n"}
{"cmd": "import_table_csv", "name": "Screws", "csv": "Size [Text],d [mm]\r\nM5,5\r\n"}
```

The file is UTF-8 (a byte order mark is skipped) with RFC 4180 quoting and CRLF, read and written as the parameters CSV is; a header with semicolons and no comma is read with `;` between fields.

## Also described in

- [Tables › Tables as CSV](../topics/tables.md#tables-as-csv)
