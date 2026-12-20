# `sketch_supports`

Tells which components' faces and planes a component's next sketch may not be attached to under the design policies, and why.

A query of [Design policy](../topics/design-policy.md). Asked as `{"query": "sketch_supports", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `component` |  |  |  | no | (default: the active one) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "component": "C2",
  "query": "sketch_supports"
}
```

## Result

`component`; `denied`: owners whose faces and planes its next sketch (made at the marker; while the component has no sketch or modelling feature before the marker, its first, and the first-sketch settings apply) cannot be attached to, `component`, `name`, `reason`; `denied_paths`: the occurrence paths (`O1/O4`, `""` for the root) that show them, with the reason; `sketches`: the reason the component refuses sketches, or null

## Refusals and errors

- `component`; `denied`: owners whose faces and planes its next sketch (made at the marker; while the component has no sketch or modelling feature before the marker, its first, and the first-sketch settings apply) cannot be attached to, `component`, `name`, `reason`; `denied_paths`: the occurrence paths (`O1/O4`, `""` for the root) that show them, with the reason; `sketches`: the reason the component refuses sketches, or null

## Also described in

- [Queries](../topics/queries.md)
