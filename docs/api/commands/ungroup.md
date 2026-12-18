# `ungroup`

Takes a timeline group away; its features stay.

A command of [Commands › Timeline and parameters](../topics/commands.md#timeline-and-parameters). Run as `{"cmd": "ungroup", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` | string |  |  | yes | The timeline group by its name |

## Example

```json
{
  "cmd": "ungroup",
  "name": "Base"
}
```

## Result

the features stay
