# `cut_sheet`

Gives a cut sheet: the parts laid out on it with their counts and outlines, and its warnings.

A query of [Cut sheets](../topics/cut-sheets.md). Asked as `{"query": "cut_sheet", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` |  |  |  |  |  |
| `geometry` |  |  |  |  | (true) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "drawing": "CutSheet1",
  "geometry": false,
  "query": "cut_sheet"
}
```

## Result

the cut sheet and its parts ([below](../topics/cut-sheets.md#the-cut_sheet-query))

## In the reference

Classes: the commands but `export_cut_sheet` and `post_cut_sheet` and the queries are the model's; `export_cut_sheet` and `post_cut_sheet` write a file. MCP's `model_export` takes `cut_sheet` (and `labels`) to write one as DXF or SVG.

## Also described in

- [Commands › nest_cut_sheet](../topics/commands.md#nest_cut_sheet)
- [Insert Sheet Parts › sheet_fold: along a curved line](../topics/insert-sheet-parts.md#sheet_fold-along-a-curved-line)
- [Saw plans: plan_saw_cuts, saw_plan and search_saw_savings](../topics/saw-plans-plan_saw_cuts-saw_plan-and-search_saw_savings.md)
- [Drawings in the design](../topics/drawings-in-the-design.md)
- [Exporting drawings with `model_export`](../topics/exporting-drawings-with-model_export.md)
- [Cut sheets](../topics/cut-sheets.md)
- [Cut sheets › The `cut_sheet` query](../topics/cut-sheets.md#the-cut_sheet-query)
