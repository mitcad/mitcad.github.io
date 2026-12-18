# `add_purchased_item`

Adds a purchased item to the design: something bought or cut beside its bodies (magnets, a pin cut from filament, screws), listed by the bill of materials as a purchased row of the design, and of every component the design is inserted into with options, as many times as it is placed. Its quantity and length are expressions of the design's parameters, worked out when the items are listed, so they follow parameters, rows and options; a quantity of 0 leaves the row out. One undo step that recomputes nothing.

A command of [Purchased items of a design](../topics/purchased-items-of-a-design.md). Run as `{"cmd": "add_purchased_item", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `designation` | string |  |  | yes | What the bill of materials calls it; one item of the design each |
| `quantity` | string or number | mm |  | yes | How many per placement of the design: a count, a number without a unit; a fraction is rounded up: an expression of the design's parameters ("Cells * 4", "if(Magnets; 8; 0)", "Width - 2 mm") or a number |
| `length` | string or number | mm |  | no | How long each is, when it is cut to a length: a length (a bare number is in the design's length unit): an expression of the design's parameters ("Cells * 4", "if(Magnets; 8; 0)", "Width - 2 mm") or a number |
| `part_number` | string |  |  | no | The supplier's article number |
| `supplier` | string |  |  | no | Who sells it |
| `supplier_url` | string |  |  | no | Its product page |

## Example

```json
{
  "cmd": "add_purchased_item",
  "designation": "Magnet 6x2",
  "quantity": "4"
}
```

```json
{
  "cmd": "add_purchased_item",
  "designation": "Hinge pin",
  "length": "100 mm",
  "quantity": 2
}
```

## Result

the item with value (quantity, length in mm) and error.

Effect: adds the item; undo step `Add Purchased Item Magnet 6x2`, nothing recomputes; refused in words: no designation (`a purchased item needs a designation`), a designation the design has (`the design has a purchased item Magnet 6x2 already`), a quantity that cannot be worked out, has a unit (`the quantity has a unit; it must be a count, a number without a unit`), gives a text or is below 0, a length that is not a length or not more than 0 (while the quantity is more than 0); result the item as the query lists it

## Refusals and errors

- adds the item; undo step `Add Purchased Item Magnet 6x2`, nothing recomputes; refused in words: no designation (`a purchased item needs a designation`), a designation the design has (`the design has a purchased item Magnet 6x2 already`), a quantity that cannot be worked out, has a unit (`the quantity has a unit; it must be a count, a number without a unit`), gives a text or is below 0, a length that is not a length or not more than 0 (while the quantity is more than 0); result the item as the query lists it

## Also described in

- [Purchased items of a design](../topics/purchased-items-of-a-design.md)
