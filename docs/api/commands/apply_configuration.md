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

## Refusals and errors

- The `configure` query takes one of its three forms: `library` with `component` or `parameters` is refused, `component` with `values` too (its values to try are `parameters`), and `config` without `component` (the design's own rows are applied with `apply_configuration`).

## In the reference

The `configure` query takes one of its three forms: `library` with `component` or `parameters` is refused, `component` with `values` too (its values to try are `parameters`), and `config` without `component` (the design's own rows are applied with `apply_configuration`).

## Also described in

- [Configurations: options, rows and rules › The table](../topics/configurations-options-rows-and-rules.md#the-table)
- [Configurations: options, rows and rules › The cascade](../topics/configurations-options-rows-and-rules.md#the-cascade)
- [Configurations: options, rows and rules › Commands and queries](../topics/configurations-options-rows-and-rules.md#commands-and-queries)
- [Profiles › A whole sketch text as one profile](../topics/profiles.md#a-whole-sketch-text-as-one-profile)
