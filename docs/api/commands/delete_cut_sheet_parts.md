# `delete_cut_sheet_parts`

Deletes parts of a cut sheet.

A command of [Cut sheets](../topics/cut-sheets.md). Run as `{"cmd": "delete_cut_sheet_parts", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The cut sheet: its id (D1) or name |
| `parts` | array of integer |  |  | yes | The parts by their ids |

## Example

```json
{
  "cmd": "delete_cut_sheet_parts",
  "drawing": "D1",
  "parts": [
    2,
    3
  ]
}
```

## Result

`deleted`; undo step `Delete component 3 of CutSheet1` or `Delete 2 components of CutSheet1`
