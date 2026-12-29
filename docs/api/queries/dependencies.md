# `dependencies`

Lists what a feature, sketch, body, parameter, component, occurrence, origin plane, CAM setup or operation is made from and what is made from it, as expandable paths with each dependency's reason, broken, lost, external and circular references marked, and what an edit or a deletion of it may affect.

A query of [Dependencies of a design object](../topics/dependencies-of-a-design-object.md). Asked as `{"query": "dependencies", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `of` |  |  |  |  | one object, `{feature}`, `{body}`, `{parameter}`, `{component}`, `{occurrence}` (a path from the root, `O1/O3`, or its names), `{origin: "xy"\|"xz"\|"yz", component}` (the root when left out),… |
| `direction` |  |  |  | no | (`both`, the default, `parents` or `children`) |
| `impact` |  |  |  |  | (`edit` or `delete`) |
| `limit` |  |  | `500` | no | (the branches a tree lists at most, default 500) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "direction": "both",
  "impact": "delete",
  "of": {
    "feature": "F3"
  },
  "query": "dependencies"
}
```

## Result

`{of, placement, parents, children, truncated, nodes}`, with `impact` when asked. Read-only: no undo step, no recompute, no file read

## In the reference

```json
{"query": "dependencies", "of": {"feature": "F3"}, "direction": "both", "impact": "delete"}
```

The application's window: app/COMMANDS.md, "Dependencies of a design object".

## Also described in

- [Values › Formulas in the style of spreadsheets](../topics/values.md#formulas-in-the-style-of-spreadsheets)
- [Bindings: values from expressions](../topics/bindings-values-from-expressions.md)
- [Queries](../topics/queries.md)
- [Dependencies of a design object](../topics/dependencies-of-a-design-object.md)
- [Parameters › Parameter limits](../topics/parameters.md#parameter-limits)
- [Components and occurrences › Component commands and queries](../topics/components-and-occurrences.md#component-commands-and-queries)
