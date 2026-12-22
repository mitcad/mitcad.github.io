# `set_flat_pattern`

Creates or changes a sheet-metal body's Flat Pattern; a field left out keeps its setting (a new one needs stationary).

A command of [Commands › set_flat_pattern](../topics/commands.md#set_flat_pattern). Run as `{"cmd": "set_flat_pattern", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `body` | string |  |  | yes | The sheet-metal body (its uid, F2.b0) |
| `face` | string or null |  |  | no | A lofted flange's or contour roll's own sheet: the face picked as the Fixed Face (a face name of either body), which the blank is laid in the plane of; null clears it |
| `reference_side` | one of `front`, `back` |  | `front` | no | The material side the drawing looks at, from outside the sheet; the other side mirrors it |
| `shown` | boolean |  |  | no | The view shows the developed solid in place of the body |
| `stationary` | object |  |  | no | The panel that stays fixed and gives the 2D frame (as the sheet query names panels) |
| `x_axis` | object |  |  | no | The 2D x axis: the fixed panel's own material x axis |

## Example

```json
{
  "body": "F3.b0",
  "cmd": "set_flat_pattern",
  "reference_side": "front",
  "stationary": {
    "feature": "F3",
    "slot": 0
  }
}
```

## Refusals and errors

- Refused for a body that has no sheet state at the marker and for a panel the sheet does not have.
- The refusals a person reads name the body as the browser does, never by its uid (`the chosen fixed panel is not a panel of Bracket`).

## In the reference

Creates or changes a sheet-metal body's Flat Pattern item ([Flat Pattern items](../topics/flat-pattern.md#flat-pattern-items)). An MCP model command.

```json
{"cmd": "set_flat_pattern","body":"F3.b0","stationary":{"feature":"F3","slot":0},
 "x_axis":{"type":"panel_x"},"reference_side":"front"}
{"cmd": "set_flat_pattern","body":"F3.b0","shown":true}
```

Arguments: `body` (uid or name), and any of `stationary` (the fixed panel), `x_axis` (`{"type":"panel_x"}`), `reference_side` (`front` or `back`, Seen From) and `shown` (show the developed solid in place of the folded body). Omitted fields keep their previous values; a new item fixes the body's first panel, the panel's own x axis and the front side, and is not shown. Where the fixed panel's feature gives the sheet no panel any more, a `set_flat_pattern` without `stationary` fixes the sheet's first panel. A call that gives `stationary`, `x_axis` or `reference_side` (Edit Flat Pattern's OK) gives the item the frame of the Seen From side (`seen_side`) and moves what its drawings' Flat Pattern views keep with the blank in the same undo step; one that gives only `shown` (Show Flat Pattern) keeps the frame and carries nothing ([Seen From and the drawing's frame](../topics/flat-pattern.md#seen-from-and-the-drawings-frame)). On a lofted flange's or a contour roll's sheet, `face` (a face name) is the face picked as the Fixed Face: the blank lies in the plane touching it (see [The Flat Pattern by the picked face](../topics/sheet-process-profiles.md#the-flat-pattern-by-the-picked-face)); a call with `stationary` and no `face` drops the face kept, one with neither keeps it.

Setting the same values again is no undo step; each change is one undo step (`Edit Flat Pattern`, or `Show Flat Pattern` / `Show Folded Body` for `shown`) that recomputes nothing. Refused for a body that has no sheet state at the marker and for a panel the sheet does not have. The refusals a person reads name the body as the browser does, never by its uid (`the chosen fixed panel is not a panel of Bracket`).

## Also described in

- [Feature definitions › sheet_punch](../topics/feature-definitions.md#sheet_punch)
- [Flat Pattern › Seen From and the drawing's frame](../topics/flat-pattern.md#seen-from-and-the-drawings-frame)
- [Sheet process profiles › The Flat Pattern by the picked face](../topics/sheet-process-profiles.md#the-flat-pattern-by-the-picked-face)
- [Flat Pattern views › What a view keeps follows its blank](../topics/flat-pattern-views.md#what-a-view-keeps-follows-its-blank)
