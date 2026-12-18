# `set_bend_order`

Sets the order a sheet-metal body's bends are made in, kept with its Flat Pattern (made with a new one's settings when the body has none): the bends given take the numbers from first on in the order given, the other bends keep their order around them; automatic gives the bends their automatic order again (from the outside of the blank in, then the shorter bend line first). Only bends with a line on the Flat Pattern are numbered; bends removed later are passed over and bends added later follow with the next numbers. The bend table, the flat_pattern query and the Flat Pattern views of drawings list and label the bends with these numbers.

A command of [Bend Order](../topics/bend-order.md). Run as `{"cmd": "set_bend_order", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `body` | string |  |  | yes | The sheet-metal body (its uid, F2.b0) |
| `automatic` | boolean |  |  | no | The automatic order again; no bends or first with it |
| `bends` | array of object |  |  | no | The bends to number, in their new order (as the flat_pattern query names bends) |
| `first` | integer |  | `1` | no | The number the first bend given takes |

## Example

```json
{
  "bends": [
    {
      "feature": "F6",
      "slot": 0
    },
    {
      "feature": "F4",
      "slot": 0
    }
  ],
  "body": "F3.b0",
  "cmd": "set_bend_order"
}
```

```json
{
  "bends": [
    {
      "feature": "F7",
      "slot": 0
    }
  ],
  "body": "F3.b0",
  "cmd": "set_bend_order",
  "first": 2
}
```

```json
{
  "automatic": true,
  "body": "F3.b0",
  "cmd": "set_bend_order"
}
```

## Result

bend_order (number and bend, first first).

## Refusals and errors

- Refused in words: a pick that is no bend with a line on the Flat Pattern, a bend picked twice, a `first` that leaves the picks no room (`the first number of the picked bends is from 1 to 3: the sheet's bends are numbered up to 4`), no bends without `automatic`, `automatic` with bends or `first`, and a body that is no sheet or whose Flat Pattern cannot be made (the Flat Pattern's refusal).
- A table annotation `bend_table` (`add_drawing_annotation` with `at` and an optional `table`, as a hole table; no picks) lists the bends of the Flat Pattern its view shows, a row per bend in the bend order: the columns `order`, `direction` (`UP`, `DOWN`), `angle` (`90°`) and `radius` (in the sheet's units), any of them in any order (`columns`), sorted by `order` unless `sort` names another, its title `BENDS (mm)` unless `title` is given; tags, origin, levels and grouping are refused.
- A view that shows no Flat Pattern is refused (`a bend table lists the bends of a Flat Pattern: this view shows no Flat Pattern; …`).

## In the reference

The order a press brake makes a sheet's bends in, numbered from 1, kept with the sheet's Flat Pattern item (file field `bend_order` of its `flat_patterns` entry, left out while the order is automatic). Only the bends with a line on the Flat Pattern are numbered (those the bend table lists).

- **Automatic order** (no order set): from the outside in, the bend whose line lies farthest from the middle of the blank's bounds first (the distance from that point to the line through each piece of the bend's centre line, the farthest piece's); bends as far out (within 0.01 mm) by the length of their lines, the shorter first, then by id. It does not depend on the viewed side.
- **A set order** lists bends; the order in force is its bends that the sheet still has, in its order, then the others in their automatic order. So a bend removed later is passed over and the others close up, and a bend added later takes the next number.
- **`set_bend_order`**: `{"cmd": "set_bend_order", "body": "F3.b0", "bends": [{"feature": "F6", "slot": 0}, {"feature": "F4", "slot": 0}], "first": 1}`: the bends given take the numbers from `first` (1 when left out) on, in the order given; the other bends keep their order around them (one bend with `first` moves it to that number). The whole order in force is kept, with a new Flat Pattern item's settings when the body has none. `{"cmd": "set_bend_order", "body": "F3.b0", "automatic": true}` takes the order away (nothing to do when the body has no item). One undo step (`Bend Order`, `Automatic Bend Order`); the same order again is none. The answer is `bend_order`: `[{"number": 1, "bend": {...}}, …]`, the order in force. Refused in words: a pick that is no bend with a line on the Flat Pattern, a bend picked twice, a `first` that leaves the picks no room (`the first number of the picked bends is from 1 to 3: the sheet's bends are numbered up to 4`), no bends without `automatic`, `automatic` with bends or `first`, and a body that is no sheet or whose Flat Pattern cannot be made (the Flat Pattern's refusal). An MCP model command.
- **The `flat_pattern` query** of a valid pattern has `bend_order`: `{"set": false, "bends": [{"number": 1, "bend": {"feature": "F5", "slot": 0}}, …]}` (`set` whether an order is kept), and its `settings` the kept `bend_order`.
- **The `bend_table` query**: `{"query": "bend_table", "body": "F3.b0"}` (optional `reference_side`) answers what `export_bend_table` writes in JSON, without a file: `bends` and `rows`, in the bend order, each row with `order`, its bend's number. `export_bend_table` writes its rows in the bend order too, `order` the last CSV column (commands-2.md, "Bend table export").
- **Drawings**: a Flat Pattern view's bend notes start with the bend's number (`1: UP 90° R3`); the `drawing` query lists its `bend_lines` in the bend order, each with `number`. A table annotation `bend_table` (`add_drawing_annotation` with `at` and an optional `table`, as a hole table; no picks) lists the bends of the Flat Pattern its view shows, a row per bend in the bend order: the columns `order`, `direction` (`UP`, `DOWN`), `angle` (`90°`) and `radius` (in the sheet's units), any of them in any order (`columns`), sorted by `order` unless `sort` names another, its title `BENDS (mm)` unless `title` is given; tags, origin, levels and grouping are refused. A view that shows no Flat Pattern is refused (`a bend table lists the bends of a Flat Pattern: this view shows no Flat Pattern; …`). Its `drawing` query entry has `columns`, `available`, `sort`, `rows` and `cells` (the rows' texts).
- **Unchanged**: the order is not part of the Flat Pattern's evaluation (its fingerprint leaves it out, as `shown`): the developed blank, its bend lines and its DXF file are the same with any order or none.

## Also described in

- [Bend Order on a Flat Pattern shown in the view](../topics/bend-order-on-a-flat-pattern-shown-in-the-view.md)
