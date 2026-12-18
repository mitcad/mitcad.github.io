# `table_csv_preview`

Tells what importing CSV into a table would do, without changing anything.

A query of [Tables › Tables as CSV](../topics/tables.md#tables-as-csv). Asked as `{"query": "table_csv_preview", …}`.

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

what `import_table_csv` would do (the answer below, without `moves`); nothing changes

## In the reference

```json
{"query": "table_csv", "name": "Screws"}
{"query": "table_csv_preview", "name": "Screws", "csv": "Size [Text];d [mm]\r\nM5;5\r\n"}
{"cmd": "import_table_csv", "name": "Screws", "csv": "Size [Text],d [mm]\r\nM5,5\r\n"}
```

The file is UTF-8 (a byte order mark is skipped) with RFC 4180 quoting and CRLF, read and written as the parameters CSV is; a header with semicolons and no comma is read with `;` between fields.

## Also described in

- [Tables › Tables as CSV](../topics/tables.md#tables-as-csv)
