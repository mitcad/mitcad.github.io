# `import_table_csv`

Creates a table from CSV text, or replaces it whole.

A command of [Tables › Tables as CSV](../topics/tables.md#tables-as-csv). Run as `{"cmd": "import_table_csv", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `csv` | string | mm |  | yes | The CSV text: a header of column names with their units in brackets (Size [Text],d [mm]), then a row per line |
| `name` | string |  |  | yes | The table |

## Example

```json
{
  "cmd": "import_table_csv",
  "csv": "Size [Text],dk [mm]\r\nM5,8.5\r\nM6,10\r\n",
  "name": "Screws"
}
```

## Result

what it did (as the table_csv_preview query), moves.

what it did, as the preview, and `moves`: the configuration options it moved, as `set_table`'s ([Configurations and tables](../topics/configurations-options-rows-and-rules.md#configurations-and-tables); empty when the table is already as the file has it); creates the table `name` or replaces it whole (a table it replaces keeps its comment); one undo step `Import Table <name>`, none when the table is already as the file has it

## In the reference

```json
{"query": "table_csv", "name": "Screws"}
{"query": "table_csv_preview", "name": "Screws", "csv": "Size [Text];d [mm]\r\nM5;5\r\n"}
{"cmd": "import_table_csv", "name": "Screws", "csv": "Size [Text],d [mm]\r\nM5,5\r\n"}
```

The file is UTF-8 (a byte order mark is skipped) with RFC 4180 quoting and CRLF, read and written as the parameters CSV is; a header with semicolons and no comma is read with `;` between fields.

## Also described in

- [Tables › Tables as CSV](../topics/tables.md#tables-as-csv)
- [Configurations: options, rows and rules › Configurations and tables](../topics/configurations-options-rows-and-rules.md#configurations-and-tables)
