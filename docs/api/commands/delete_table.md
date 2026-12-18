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

`{}`; refused while something uses it, naming each (`table Made is used by the rule Made sizes`): a parameter (its expression, a limit, or a column as its allowed values), a table pattern, a configuration row, or a rule (`in_table`, or a list of its column); undo step `Delete Table <name>`

## Refusals and errors

- `{}`; refused while something uses it, naming each (`table Made is used by the rule Made sizes`): a parameter (its expression, a limit, or a column as its allowed values), a table pattern, a configuration row, or a rule (`in_table`, or a list of its column); undo step `Delete Table <name>`
- Deletes a table; refused while a parameter or a configuration row uses it.

## Also described in

- [Configurations: options, rows and rules › Configurations and tables](../topics/configurations-options-rows-and-rules.md#configurations-and-tables)
- [Optimize Design: unused resources](../topics/optimize-design-unused-resources.md)
