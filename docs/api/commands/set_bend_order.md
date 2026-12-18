# `set_bend_order`

Sets the order a sheet-metal body's bends are made in, kept with its Flat Pattern (made with a new one's settings when the body has none): the bends given take the numbers from first on in the order given, the other bends keep their order around them; automatic gives the bends their automatic order again (from the outside of the blank in, then the shorter bend line first). Only bends with a line on the Flat Pattern are numbered; bends removed later are passed over and bends added later follow with the next numbers. The bend table, the flat_pattern query and the Flat Pattern views of drawings list and label the bends with these numbers.

A command of [Commands › set_bend_order](../topics/commands.md#set_bend_order). Run as `{"cmd": "set_bend_order", …}`.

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

## In the reference

Sets the order a press brake makes a sheet's bends in, or makes it automatic again ([Bend Order](../topics/flat-pattern.md#bend-order)). An MCP model command.

```json
{"cmd": "set_bend_order", "body": "F3.b0", "bends": [{"feature": "F6", "slot": 0}, {"feature": "F4", "slot": 0}], "first": 1}
{"cmd": "set_bend_order", "body": "F3.b0", "automatic": true}
```

The bends given take the numbers from `first` (1 when left out) on, in the order given; the other bends keep their order around them (one bend with `first` moves it to that number). The whole order in force is kept, with a new Flat Pattern item's settings when the body has none. `automatic: true` takes the order away (nothing to do when the body has no item). One undo step (`Bend Order`, `Automatic Bend Order`); the same order again is none. The answer is `bend_order`: `[{"number": 1, "bend": {...}}, …]`, the order in force.

Refused in words: a pick that is no bend with a line on the Flat Pattern, a bend picked twice, a `first` that leaves the picks no room (`the first number of the picked bends is from 1 to 3: the sheet's bends are numbered up to 4`), no bends without `automatic`, `automatic` with bends or `first`, and a body that is no sheet or whose Flat Pattern cannot be made (the Flat Pattern's refusal).
