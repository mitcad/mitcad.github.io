# `evaluate`

Evaluates an expression with the document's parameters and gives its value and its text in the document's unit, without changing anything.

A query of [Queries](../topics/queries.md). Asked as `{"query": "evaluate", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `expression` |  |  |  |  |  |
| `kind` |  |  |  | no | `length` (default), `angle` or `unitless` |
| `parameter` |  |  |  | no | (optional, Parameter limits) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

The reference has no example of it.

## Result

`value` (mm or rad), `text` (in the document's unit, `"40 mm"`), `references` (parameter names used), `expression` (with decimal points: `"d1 * 1,5"` gives `"d1 * 1.5"`); with `parameter` also `limited`, `limited_value`, `limited_text`

## In the reference

- `evaluate` reads the expression as a value slot of that kind does: a bare number takes the document's unit of the kind (`"90"` as an angle is 90 degrees); a result of the wrong dimensions, a syntax error or an unknown name rejects the query with the reason.

## Also described in

- [Values](../topics/values.md)
- [Queries](../topics/queries.md)
- [Printed fit parameters](../topics/printed-fit-parameters.md)
- [Parameter limits](../topics/parameter-limits.md)
- [Text parameters](../topics/text-parameters.md)
- [Tables](../topics/tables.md)
- [Refused expressions in words](../topics/refused-expressions-in-words.md)
