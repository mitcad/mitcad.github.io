# `rename_table_column`

Renames a table's column; the expressions that use it follow.

A command of [Tables](../topics/tables.md). Run as `{"cmd": "rename_table_column", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` | string |  |  | yes | The column |
| `new_name` | string |  |  | yes | Its new name |
| `table` | string |  |  | yes | The table |

## Example

```json
{
  "cmd": "rename_table_column",
  "name": "dk",
  "new_name": "head",
  "table": "Screws"
}
```

## Result

`{}`; the same; undo step `Rename Column <table>.<name> to <new_name>`
