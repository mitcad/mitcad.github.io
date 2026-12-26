# `evaluate`

Evaluates an expression with the document's parameters and gives its value and its text in the document's unit, without changing anything.

A query of [Queries](../topics/queries.md). Asked as `{"query": "evaluate", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `expression` |  |  |  |  |  |
| `kind` |  |  |  | no | `length` (default), `angle` or `unitless` |
| `parameter` |  |  |  | no | (optional, [Parameter limits](../topics/parameters.md#parameter-limits)) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "expression": "12,5 %",
  "kind": "ratio",
  "query": "evaluate"
}
```

## Result

`value` (mm or rad), `text` (in the document's unit, `"40 mm"`), `references` (parameter names used), `expression` (with decimal points: `"d1 * 1,5"` gives `"d1 * 1.5"`); with `parameter` also `limited`, `limited_value`, `limited_text`

## In the reference

- `evaluate` reads the expression as a value slot of that kind does: a bare number takes the document's unit of the kind (`"90"` as an angle is 90 degrees); a result of the wrong dimensions, a syntax error or an unknown name rejects the query with the reason.

## Also described in

- [Values](../topics/values.md)
- [Values › Refused expressions in words](../topics/values.md#refused-expressions-in-words)
- [Queries](../topics/queries.md)
- [Parameters › Parameter limits](../topics/parameters.md#parameter-limits)
- [Parameters › Text parameters](../topics/parameters.md#text-parameters)
- [Tables](../topics/tables.md)
- [Ratios in percent](../topics/ratios-in-percent.md)
- [Faces that keep their tools' appearances](../topics/faces-that-keep-their-tools-appearances.md)
- [Surface modelling › Surface extrusions, revolutions, sweeps and lofts › Curves of a curve feature](../topics/surface-modelling.md#curves-of-a-curve-feature)
- [Queries › flat_pattern](../topics/queries.md#flat_pattern)
- [Flat Pattern › Seen From and the drawing's frame](../topics/flat-pattern.md#seen-from-and-the-drawings-frame)
- [Import and export › Import reports › The time of each item](../topics/import-and-export.md#the-time-of-each-item)
- [Printed fit parameters](../topics/printed-fit-parameters.md)
