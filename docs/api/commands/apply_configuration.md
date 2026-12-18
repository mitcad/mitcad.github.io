# `apply_configuration`

Applies a configuration row.

A command of [Configurations: options, rows and rules › Commands and queries](../topics/configurations-options-rows-and-rules.md#commands-and-queries). Run as `{"cmd": "apply_configuration", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` | string |  |  | yes | The row |

## Example

```json
{
  "cmd": "apply_configuration",
  "name": "M5"
}
```

## Result

changed (parameters whose values changed), moves.

`changed` (parameters whose values changed), `moves`; undo step `Apply M5x16`

## Also described in

- [A whole sketch text as one profile](../topics/a-whole-sketch-text-as-one-profile.md)
- [Configurations: options, rows and rules › The table](../topics/configurations-options-rows-and-rules.md#the-table)
- [Configurations: options, rows and rules › The cascade](../topics/configurations-options-rows-and-rules.md#the-cascade)
