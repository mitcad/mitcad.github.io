# `remove_property`

Removes a stored property; an occurrence's component value shows again.

A command of [Properties](../topics/properties.md). Run as `{"cmd": "remove_property", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `key` | string |  |  | yes | The key |
| `owner` | string |  |  | yes | The owner by id or name: a component (C2, C0 the root), an occurrence (O3, Wall:2, O1/O4) or a body (F7.b0) |
| `set` | string |  |  | yes | The property set |

## Example

```json
{
  "cmd": "remove_property",
  "key": "Mark",
  "owner": "C0",
  "set": "Identity"
}
```

## Result

`{}`; an occurrence's component value shows again. Refused when there is none

## Refusals and errors

- Refused when there is none

## Also described in

- [Order lists](../topics/order-lists.md)
- [Print profiles › The Print property sets](../topics/print-profiles.md#the-print-property-sets)
