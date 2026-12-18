# `rename_table`

Renames a table; the expressions that use it follow.

A command of [Tables](../topics/tables.md). Run as `{"cmd": "rename_table", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` | string |  |  | yes | The table |
| `new_name` | string |  |  | yes | Its new name |

## Example

```json
{
  "cmd": "rename_table",
  "name": "Screws",
  "new_name": "Bolts"
}
```

## Result

`{}`; the expressions, limits, configuration values and rules that use it follow; undo step `Rename Table <name> to <new_name>`
