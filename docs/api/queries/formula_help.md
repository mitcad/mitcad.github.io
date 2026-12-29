# `formula_help`

Helps write an expression: the supported functions with their arguments, the argument the cursor is in and the value of the selected part. It never changes the expression or the parameters.

A query of [Parameters › Formula assistance](../topics/parameters.md#formula-assistance). Asked as `{"query": "formula_help", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `expression` |  |  |  | no | `cursor` and optional `selection_end` (UTF-8 byte positions) |
| `kind` | value | mm |  | no | (`length`, the default, `angle`, `unitless` or `text`), optional `unit` (`"mm"`, `"deg"`, `"mm^2"`, `""` for a number, `"Text"`: checks the value in that unit, in place of `kind`'s) |
| `parameter` |  |  |  |  | (evaluates in that existing parameter's unit) |
| `tokens_only` |  |  |  |  | and for an equation curve's formula `variable` |
| `variable_value` |  |  |  |  |  |
| `variable_unit` |  |  |  |  |  |
| `expression_units` |  |  |  |  | (below) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "cursor": 6,
  "expression": "FLOOR(length / pitch)",
  "kind": "unitless",
  "query": "formula_help",
  "selection_end": 20
}
```

## Result

`functions`, and as the formula allows `signature`, `result`, `selection`, `error`, `units`, `tokens`, `tables` (below); with `tokens_only` only `tokens`. Read-only: it never changes the formula, parameters or limits

## In the reference

```json
{"query":"formula_help","expression":"FLOOR(length / pitch)","cursor":6,"selection_end":20,"kind":"unitless"}
```

## Also described in

- [Values › Refused expressions in words](../topics/values.md#refused-expressions-in-words)
- [Parameters › Formula assistance](../topics/parameters.md#formula-assistance)
- [Tables](../topics/tables.md)
- [Ratios in percent](../topics/ratios-in-percent.md)
- [Sketch commands › Equation curves in a sketch](../topics/sketch-commands.md#equation-curves-in-a-sketch)
- [Sketch commands › Equation curves in a sketch › Equation curve variables with a unit](../topics/sketch-commands.md#equation-curve-variables-with-a-unit)
- [The linked parameter beside a driven dimension](../topics/the-linked-parameter-beside-a-driven-dimension.md)
