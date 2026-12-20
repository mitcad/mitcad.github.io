# `constraint_row`

Tells what kinds of geometry two references are, which assembly constraint types fit them, the likeliest first, and their current offset, angle and twist.

A query of [Assembly constraints › Constraint set commands and queries](../topics/assembly-constraints.md#constraint-set-commands-and-queries). Asked as `{"query": "constraint_row", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `a` |  |  |  |  |  |
| `b` |  |  |  |  | (references {`occurrence`, `geometry`, `frame_override`}; `occurrence` a path from `component`, uids or names) |
| `a2` |  |  |  |  |  |
| `b2` |  |  |  |  |  |
| `type` |  |  |  | no | (optional) |
| `parallel` | boolean |  | `false` | no | (a center's, default false) |
| `component` |  |  |  |  | (the active one when left out) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "a": {
    "geometry": {
      "body": "F2.b0",
      "face": "F2:end_b"
    },
    "occurrence": "O1"
  },
  "b": {
    "geometry": {
      "body": "F2.b0",
      "face": "F2:end_a"
    },
    "occurrence": "O2"
  },
  "query": "constraint_row"
}
```

## Result

`kinds` {`a`, `b`: `point`, `plane`, `axis`, `circle`, `cylinder`, `sphere`}, `types` (those the references fit, the likeliest first: two circles an insert, a circle and a cylinder an axis insert, a cylinder or sphere with a plane, or spheres, a tangent, else an align), `type` (the first), `measures` (in the component at the marker: `offset` a's origin above b's plane or circle, or two points' distance; `angle` between the z axes; `twist` a's x axis about b's z); with `type`: `fits` and `error`, and `reference` (`a`, `a2`, `b` or `b2`) when a center's error is about one reference

## In the reference

- The application asks `constraint_row` before it adds a row: the types to offer, the measures to start from, and the error to show at a field.

## Also described in

- [Assembly constraints](../topics/assembly-constraints.md)
- [Assembly constraints › Constraint references and types](../topics/assembly-constraints.md#constraint-references-and-types)
- [Assembly constraints › Center rows](../topics/assembly-constraints.md#center-rows)
- [Assembly constraints › Constraint set commands and queries](../topics/assembly-constraints.md#constraint-set-commands-and-queries)
