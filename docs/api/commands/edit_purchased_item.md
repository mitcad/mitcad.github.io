# `edit_purchased_item`

Changes a purchased item of the design; what is left out stays. One undo step that recomputes nothing.

A command of [Purchased items of a design](../topics/purchased-items-of-a-design.md). Run as `{"cmd": "edit_purchased_item", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `designation` | string |  |  | yes | The item |
| `length` | string or number | mm |  | no | Its new length; the empty text removes it: an expression of the design's parameters ("Cells * 4", "if(Magnets; 8; 0)", "Width - 2 mm") or a number |
| `new_designation` | string |  |  | no | Its new designation |
| `part_number` | string |  |  | no | The supplier's article number |
| `quantity` | string or number | mm |  | no | Its new quantity: an expression of the design's parameters ("Cells * 4", "if(Magnets; 8; 0)", "Width - 2 mm") or a number |
| `supplier` | string |  |  | no | Who sells it |
| `supplier_url` | string |  |  | no | Its product page |

## Example

```json
{
  "cmd": "edit_purchased_item",
  "designation": "Magnet 6x2",
  "quantity": "8"
}
```

## Result

the item as add_purchased_item gives it.

Effect: changes the item, what is left out stays; undo step `Edit Purchased Item Magnet 6x2` (none when nothing changes); refused as `add_purchased_item` is, and an item the design does not have (`the design has no purchased item Washer`); result the item

## Refusals and errors

- changes the item, what is left out stays; undo step `Edit Purchased Item Magnet 6x2` (none when nothing changes); refused as `add_purchased_item` is, and an item the design does not have (`the design has no purchased item Washer`); result the item

## Also described in

- [Purchased items of a design](../topics/purchased-items-of-a-design.md)
