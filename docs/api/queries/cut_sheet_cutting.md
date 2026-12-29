# `cut_sheet_cutting`

Gives the cutting paths of a cut sheet for a plasma torch: each part's loops moved by half the kerf, in the order they are cut.

A query of [Cut sheets](../topics/cut-sheets.md). Asked as `{"query": "cut_sheet_cutting", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` |  |  |  |  | `cutting` and `kerf` to try in place of the cut sheet's (nothing kept) |
| `geometry` |  |  |  |  | (true) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
[
  {
    "drawing": "CutSheet1",
    "geometry": false,
    "query": "cut_sheet_cutting"
  },
  {
    "cmd": "edit_cut_sheet",
    "cutting": {
      "feed": 3000
    },
    "drawing": "CutSheet1"
  },
  {
    "cmd": "post_cut_sheet",
    "drawing": "CutSheet1",
    "path": "sheet.nc"
  }
]
```

## Result

the plasma torch's cutting paths and what keeps the sheet from being cut ([below](../topics/cut-sheets.md#cutting-a-cut-sheet-with-a-plasma-torch))

## Also described in

- [Cut sheets](../topics/cut-sheets.md)
- [Cut sheets › Kerf compensation on cut sheets](../topics/cut-sheets.md#kerf-compensation-on-cut-sheets)
- [Cut sheets › Cutting a cut sheet with a plasma torch](../topics/cut-sheets.md#cutting-a-cut-sheet-with-a-plasma-torch)
