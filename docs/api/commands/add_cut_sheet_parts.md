# `add_cut_sheet_parts`

Adds bodies as parts of a cut sheet, each count times.

A command of [Cut sheets](../topics/cut-sheets.md). Run as `{"cmd": "add_cut_sheet_parts", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `bodies` | array of string or object |  |  | yes | The bodies: each a body's uid or name, or {"body", "occurrence", "count", "grain", "coped"} with the occurrence path that places it, how many of it (the command's count when left out), its grain (length, width or free; a BUILD panel's own, else free, when left out) and, for the template of a coped tube end to wrap round the tube, the end (a or b) |
| `drawing` | string |  |  | yes | The cut sheet: its id (D1) or name |
| `at` | array of number | mm |  | no | Where the first one's middle goes; a free place when left out: [x, y] in sheet mm |
| `count` | integer |  |  | no | How many of each |
| `face` | string |  |  | no | The planar face they are seen along, by its topological name (one body only); the largest when left out |
| `flat` | boolean |  | `false` | no | Each body's Flat Pattern as its part (its developed blank, outline and bend lines) instead of a face's outline; a sheet-metal body only, and no face |
| `marks` | array of object |  |  | no | Sketches whose curves and texts are engraved or scored on the part, laid along the face it is seen along |

## Example

```json
{
  "bodies": [
    "Side"
  ],
  "cmd": "add_cut_sheet_parts",
  "count": 2,
  "drawing": "D1"
}
```

## Result

parts (their ids), warnings.

`parts`, `warnings`; undo step `Add component 3 to CutSheet1` or `Add 4 components to CutSheet1`

## Also described in

- [Sheet process profiles › Marks and profile layers](../topics/sheet-process-profiles.md#marks-and-profile-layers)
- [Insert Sheet Parts › Insert Sheet Parts: Keep Layout](../topics/insert-sheet-parts.md#insert-sheet-parts-keep-layout)
- [Bills of Materials](../topics/bills-of-materials.md)
- [Cut sheets › Flat Pattern parts, marks and tears](../topics/cut-sheets.md#flat-pattern-parts-marks-and-tears)
