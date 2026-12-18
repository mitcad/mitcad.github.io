# `transfer_bodies`

Body Transfer: moves bodies into an existing component on the timeline.

A command of [Moving features and occurrences between components › Body transfers: body_transfer](../topics/moving-features-and-occurrences-between-components.md#body-transfers-body_transfer). Run as `{"cmd": "transfer_bodies", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `bodies` | array of string |  |  | yes | The bodies (body uids, F2.b0) |
| `destination` | object |  |  | yes | The component they go into |
| `name` | string |  |  | no | The transfer feature's name |
| `source_occurrence` | string |  |  | no | Where they are seen; default the first path to their component: occurrence ids from the root, "O1/O4"; "" the root itself |

## Example

```json
{
  "bodies": [
    "F2.b0"
  ],
  "cmd": "transfer_bodies",
  "destination": {
    "component": "C2",
    "occurrence": "O1"
  }
}
```

## Result

uid, name (the transfer feature), component, component_name, bodies. The transfer_bodies query lists the components they can go into.

`uid`, `name` (the transfer feature's), `component`, `component_name`, `bodies`

## In the reference

A `body_transfer` feature moves bodies of another component into its own component, an existing one, at its point of the timeline. [Moving features into components](../topics/moving-features-and-occurrences-between-components.md#moving-features-into-components) moves the features that made the bodies, as if they had been made in the destination; Create Components from Bodies makes a new component of each body. A body transfer moves only the bodies, from where it is on the timeline:

```json
{"cmd": "transfer_bodies", "bodies": ["F2.b0"], "destination": {"component": "C2", "occurrence": "O1"}}
{"query": "transfer_bodies", "bodies": ["F2.b0"]}
```

## Also described in

- [Selection sets](../topics/selection-sets.md)
- [Moving features and occurrences between components › Body transfers: body_transfer](../topics/moving-features-and-occurrences-between-components.md#body-transfers-body_transfer)
