# `delete_table`

Deletes a table; refused while a parameter or a configuration row uses it.

A command of [Tables](../topics/tables.md). Run as `{"cmd": "delete_table", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` | string |  |  | yes | The table |

## Example

```json
{
  "cmd": "delete_table",
  "name": "Screws"
}
```

## Result

`{}`; refused while a parameter or a configuration row uses it, naming them; undo step `Delete Table <name>`

## Refusals and errors

- `{}`; refused while a parameter or a configuration row uses it, naming them; undo step `Delete Table <name>`
- Deletes a table; refused while a parameter or a configuration row uses it.
