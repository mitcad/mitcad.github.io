# `remove_purchased_item`

Removes a purchased item of the design. One undo step that recomputes nothing.

A command of [Purchased items of a design](../topics/purchased-items-of-a-design.md). Run as `{"cmd": "remove_purchased_item", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `designation` | string |  |  | yes | The item |

## Example

```json
{
  "cmd": "remove_purchased_item",
  "designation": "Magnet 6x2"
}
```

## Result

designation.

Effect: removes the item; undo step `Remove Purchased Item Magnet 6x2`; result `designation`

## Also described in

- [Purchased items of a design](../topics/purchased-items-of-a-design.md)
