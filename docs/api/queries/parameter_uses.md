# `parameter_uses`

Lists every use of a parameter in the design: the dimensions and feature fields that refer to it directly or through other parameters' formulas, those formulas and its other stored uses, or the parameters an expression refers to.

A query of [Where Used of a parameter](../topics/where-used-of-a-parameter.md). Asked as `{"query": "parameter_uses", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` |  |  |  | no | (the parameter), or without it `expression` (a field's value) and `own` (the field's own parameter), both optional |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "name": "width",
  "query": "parameter_uses"
}
```

```json
{
  "expression": "width + gap",
  "own": "d4",
  "query": "parameter_uses"
}
```

## Result

for `name`: `{name, kind, expression, uses}`; without it: `{parameters}`, the parameters the value refers to that the design has, each once in order of first appearance, `own` last when the design has it (none for neither, or for a value that does not parse)

## Refusals and errors

- An unknown name is refused (`unknown parameter w`); an unused parameter has an empty `uses`.

## In the reference

GitHub mitcad/: to see what a parameter controls before changing it. The `parameter_uses` query lists every use of one parameter in the design, read-only: a user parameter, a feature's or a dimension's model parameter (automatic as `d4` or named), or a driven dimension's reference parameter. It changes nothing: no undo step, no recompute.

```json
{"query": "parameter_uses", "name": "width"}
{"query": "parameter_uses", "expression": "width + gap", "own": "d4"}
```

An unknown name is refused (`unknown parameter w`); an unused parameter has an empty `uses`. The application's **Where Used…** shows the answer (app/COMMANDS.md, "Where Used of a parameter").

## Also described in

- [Where Used of a parameter](../topics/where-used-of-a-parameter.md)
- [Parameters by model location](../topics/parameters-by-model-location.md)
