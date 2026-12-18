# `set_configurations`

Sets the design's configuration table.

A command of [Configurations: options, rows and rules › Commands and queries](../topics/configurations-options-rows-and-rules.md#commands-and-queries). Run as `{"cmd": "set_configurations", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `configurations` | object or null |  |  | no | The table; null or an empty table removes it (model_reference {"section": "Configurations: options, rows and rules"}) |

## Example

```json
{
  "cmd": "set_configurations",
  "configurations": {
    "options": [
      "Size"
    ],
    "rows": [
      {
        "name": "M5",
        "values": {
          "Size": "'M5'"
        }
      },
      {
        "name": "M6",
        "values": {
          "Size": "'M6'"
        }
      }
    ]
  }
}
```

```json
{
  "cmd": "set_configurations",
  "configurations": null
}
```

## Result

rows (count), options, added, warnings.

`rows` (count), `options` (names, after any migration), `added` (parameters the migration made), `warnings`; refused with the first problem; undo step `Edit Configurations`

## Refusals and errors

- `rows` (count), `options` (names, after any migration), `added` (parameters the migration made), `warnings`; refused with the first problem; undo step `Edit Configurations`

## Also described in

- [Configurations: options, rows and rules › The table](../topics/configurations-options-rows-and-rules.md#the-table)
- [Configurations: options, rows and rules › Rules](../topics/configurations-options-rows-and-rules.md#rules)
- [Configurations: options, rows and rules › The cascade](../topics/configurations-options-rows-and-rules.md#the-cascade)
- [Configurations: options, rows and rules › Commands and queries](../topics/configurations-options-rows-and-rules.md#commands-and-queries)
- [Configurations: options, rows and rules › Filling a closed table](../topics/configurations-options-rows-and-rules.md#filling-a-closed-table)
