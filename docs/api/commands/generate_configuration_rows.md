# `generate_configuration_rows`

One configuration row per key of a table's column, setting an option to it.

A command of [Configurations: options, rows and rules › Configurations and tables](../topics/configurations-options-rows-and-rules.md#configurations-and-tables). Run as `{"cmd": "generate_configuration_rows", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `column` | string |  |  | yes | Its column of keys |
| `option` | string |  |  | yes | The option (a user parameter) the rows set |
| `table` | string |  |  | yes | The table |
| `columns` | array of string |  |  | no | Other columns of the table as the closed table's parameter columns |

## Example

```json
{
  "cmd": "generate_configuration_rows",
  "column": "Size",
  "option": "Size",
  "table": "Screws"
}
```

## Result

rows, added, updated, created, moves.

`rows` (the rows of the column's keys, in the table's order), `added`, `updated` (row names), `created` (the parameters the columns made), `moves`; one undo step `Generate Rows from Screws` (the parameters made, the rows and the table; undo takes the parameters made back too), nothing recomputed

## Also described in

- [Configurations: options, rows and rules › Filling a closed table](../topics/configurations-options-rows-and-rules.md#filling-a-closed-table)
