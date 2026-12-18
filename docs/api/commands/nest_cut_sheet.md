# `nest_cut_sheet`

Places every part of a cut sheet by simple automatic nesting: each turned so its longer side lies along the sheet's width, in rows from the lower left corner, the tallest first.

A command of [Commands › nest_cut_sheet](../topics/commands.md#nest_cut_sheet). Run as `{"cmd": "nest_cut_sheet", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The cut sheet: its id (D1) or name |
| `gap` | number | mm |  | no | The room between parts and from the edges, mm; 5 when left out |

## Example

```json
{
  "cmd": "nest_cut_sheet",
  "drawing": "D1",
  "gap": 5
}
```

## Result

drawing, warnings.

## Refusals and errors

- A negative gap is refused ("the gap must not be negative, got …").

## In the reference

```json
{"cmd": "nest_cut_sheet","drawing":"CutSheet1","gap":5}
```

Places every part of the cut sheet `drawing` by simple automatic nesting (`add_cut_sheet` with `"nest": true` does the same): each part turned so that its longer side lies along the sheet's width when it fits so, then in rows from the sheet's lower left corner, the tallest first, `gap` (mm, default 5) apart and from the edges. A part whose outline cannot be worked out keeps its place. A negative gap is refused ("the gap must not be negative, got …"). Parts that do not fit on the sheet are warned about in the answer's `warnings`, as for any cut sheet. One undo step, "Nest the parts of CutSheet1". The answer has `drawing` and `warnings`.

## Also described in

- [Cut sheets](../topics/cut-sheets.md)
- [Cut sheets › Cut sheet parts](../topics/cut-sheets.md#cut-sheet-parts)
