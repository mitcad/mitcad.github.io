# `components_from_bodies`

Makes a component of each body, the body moved into it.

A command of [Components and occurrences › Component commands and queries](../topics/components-and-occurrences.md#component-commands-and-queries). Run as `{"cmd": "components_from_bodies", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `bodies` | array of string |  |  | yes | The bodies (body uids, F2.b0) |

## Example

```json
{
  "bodies": [
    "F2.b0",
    "F5.b0"
  ],
  "cmd": "components_from_bodies"
}
```

## Result

components (feature, component, name each).

`components`, one per body: `feature` (its `component_from_bodies`), `component`, `name`

## Also described in

- [Gear Drive](../topics/gear-drive.md)
- [Components and occurrences](../topics/components-and-occurrences.md)
- [Components and occurrences › Component features: component_from_bodies, capture_position](../topics/components-and-occurrences.md#component-features-component_from_bodies-capture_position)
- [Moving features and occurrences between components](../topics/moving-features-and-occurrences-between-components.md)
