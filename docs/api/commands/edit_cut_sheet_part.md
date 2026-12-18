# `edit_cut_sheet_part`

Moves, turns or reorients a part; what is given changes.

A command of [Cut sheets](../topics/cut-sheets.md). Run as `{"cmd": "edit_cut_sheet_part", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The cut sheet: its id (D1) or name |
| `part` | integer |  |  | yes | The part by its id |
| `face` | string or null |  |  | no | A planar face of its body it is seen along, by its topological name; null for the largest |
| `marks` | array of object |  |  | no | Sketches whose curves and texts are engraved or scored on the part, laid along the face it is seen along |
| `move` | array of number | mm |  | no | Moved by this: [x, y] in sheet mm |
| `place` | array of number | mm |  | no | Its new place: [x, y] in sheet mm |
| `rotation` | number | ° |  | no | Its angle, degrees counter-clockwise |
| `turn` | number | ° |  | no | Turned by this many degrees more (90: a quarter turn left) |

## Example

```json
{
  "cmd": "edit_cut_sheet_part",
  "drawing": "D1",
  "part": 2,
  "turn": 90
}
```

## Result

undo step `Move part 3 of CutSheet1`, `Turn part 3 of CutSheet1` or `Edit part 3 of CutSheet1`

## In the reference

Example:

```json
[{"cmd": "add_cut_sheet", "width": 600, "height": 300,
  "bodies": ["Rib 3", "Spar"], "count": 2},
 {"cmd": "edit_cut_sheet_part", "drawing": "CutSheet1", "part": 2, "turn": 90},
 {"cmd": "export_cut_sheet", "drawing": "CutSheet1", "path": "ribs.dxf", "labels": true}]
```

Classes: the commands and the query are the model's, `export_cut_sheet` writes a file; MCP's `model_export` takes `cut_sheet` (and `labels`) to write one as DXF or SVG.

## Also described in

- [Cut sheets](../topics/cut-sheets.md)
- [Bill of Materials kinds and the Sheet Metal list](../topics/bill-of-materials-kinds-and-the-sheet-metal-list.md)
- [Sheet process profiles › Marks, profile layers and Flat Pack editing](../topics/sheet-process-profiles.md#marks-profile-layers-and-flat-pack-editing)
