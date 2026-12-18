# `delete_nest`

Deletes a nest with its sheets' setups. One undo step.

A command of [Nest Parts](../topics/nest-parts.md). Run as `{"cmd": "delete_nest", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `nest` | integer |  |  | yes | The nest's id |

## Example

```json
{
  "cmd": "delete_nest",
  "nest": 1
}
```

## Result

nest.

`{nest}`: the nest deleted with its sheets' setups; undo step `Delete Nest`
