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

`components`: `feature`, `component`, `name`

## Also described in

- [Components and occurrences](../topics/components-and-occurrences.md)
- [Gear Drive](../topics/gear-drive.md)
