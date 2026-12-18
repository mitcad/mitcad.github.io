# `transfer_bodies`

Tells where bodies can be transferred to: every placed component by its occurrence path, and why a component cannot take them.

A query of [Moving features and occurrences between components › Body transfers: body_transfer](../topics/moving-features-and-occurrences-between-components.md#body-transfers-body_transfer). Asked as `{"query": "transfer_bodies", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `bodies` |  |  |  |  |  |
| `source_occurrence` |  |  |  | no | (optional) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "bodies": [
    "F2.b0"
  ],
  "query": "transfer_bodies"
}
```

## Result

`component`, `name` (the bodies' component), `source_occurrence`, `bodies` (`uid`, `name`), `destinations`: every placed component by occurrence path, the root first, as `move_to_component`'s rows (`component`, `name`, `occurrence`, `path`, `parent_occurrence`, `eligible`, `reason`)

## In the reference

A `body_transfer` feature moves bodies of another component into its own component, an existing one, at its point of the timeline. [Moving features into components](../topics/moving-features-and-occurrences-between-components.md#moving-features-into-components) moves the features that made the bodies, as if they had been made in the destination; Create Components from Bodies makes a new component of each body. A body transfer moves only the bodies, from where it is on the timeline:

```json
{"cmd": "transfer_bodies", "bodies": ["F2.b0"], "destination": {"component": "C2", "occurrence": "O1"}}
{"query": "transfer_bodies", "bodies": ["F2.b0"]}
```

## Also described in

- [Selection sets](../topics/selection-sets.md)
- [Moving features and occurrences between components › Body transfers: body_transfer](../topics/moving-features-and-occurrences-between-components.md#body-transfers-body_transfer)
