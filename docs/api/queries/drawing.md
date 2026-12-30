# `drawing`

Gives a drawing: its sheets with their views, annotations and title block, and on request the views' drawn geometry.

A query of [Drawing annotations' commands and queries › `drawing`](../topics/drawing-annotations-commands-and-queries.md#drawing). Asked as `{"query": "drawing", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` |  |  |  |  |  |
| `sheet` |  |  |  |  | (0) |
| `geometry` |  |  |  |  | (true) |
| `title` |  |  |  |  |  |
| `cached` |  |  |  |  | (false) |
| `known_shading` |  |  |  |  |  |
| `shade_limit` |  |  |  |  |  |
| `cutting_paths` |  |  |  |  | (false) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "drawing": "D1",
  "geometry": false,
  "query": "drawing",
  "sheet": 0
}
```

## Result

the drawing's settings and `sheets`; the sheet asked for drawn: its views' boxes, its annotations, `scale`, `warnings` and, with `geometry`, its `groups` and `pens`

## In the reference

The `drawing` query gives the drawing's `sheets`, each with `name`, `size`, `orientation`, `projection`, `width`, `height`, `title_block`, `units`, `annotations`, `template` and `views` (each view's fields as the view commands describe them: [Drawings in the design](../topics/drawings-in-the-design.md) and the sections after it). The sheet asked for is drawn: each view's `box` on the sheet (null when it shows nothing), its `warnings`, or `error` (why it is not drawn: `the body F9.b0 is gone` when nothing of its subject is left, `the occurrence O3 is gone`, `its parent, view 2, is not drawn`, a kernel failure) with `broken` and a 30 mm `box` about its place, so that it can be picked and deleted; the sheet's `scale` (the first base view's) and `warnings`; `title_fields`, `frame`, `title_box`, `title_block_layout` and `revision_table_layout` ([`edit_drawing_title_block`](../topics/sheets-and-title-blocks.md#edit_drawing_title_block)). The drawing's settings: `decimals`, `text_height`, `standard`, `decimal_separator`, `paper_units`, `label_height`, `center_pattern`, `center_reach`, `letter_gap`, `sections_along_line`, `drag_box`, `grid`, `snap_grid` ([Drawing settings](../topics/drawing-settings.md)), and `extension_gap`, `line_widths`, `thin_width`, `thick_width`, `extra_thick_width`, `widths`, `length_display`, `fraction_precision`, `dimension_color` ([Drawing settings that annotations follow](../topics/drawing-settings-that-annotations-follow.md)); `revisions` and `next_revision`; `datum_letters` (the letters of the model's and every drawing's datum labels, what a frame can refer to).

## Also described in

- [Notices](../topics/notices.md)
- [Design policy › Presets of new and closed designs](../topics/design-policy.md#presets-of-new-and-closed-designs)
- [Design policy › A project's policy and presets](../topics/design-policy.md#a-projects-policy-and-presets)
- [Drawing Only designs](../topics/drawing-only-designs.md)
- [Parameters and properties in drawings › Parameters in drawings' texts](../topics/parameters-and-properties-in-drawings.md#parameters-in-drawings-texts)
- [Parameters and properties in drawings › Properties in drawings' notes and texts](../topics/parameters-and-properties-in-drawings.md#properties-in-drawings-notes-and-texts)
- [Feature definitions › Threads on drawings › A thread's lines as a dimension's pick](../topics/feature-definitions.md#a-threads-lines-as-a-dimensions-pick)
- [Feature definitions › Threads on drawings › A thread whose face does not fit it](../topics/feature-definitions.md#a-thread-whose-face-does-not-fit-it)
- [Commands › add_flat_pack](../topics/commands.md#add_flat_pack)
- [Commands › nest_cut_sheet](../topics/commands.md#nest_cut_sheet)
- [Insert Sheet Parts › sheet_swept_flange](../topics/insert-sheet-parts.md#sheet_swept_flange)
- [Saw plans: plan_saw_cuts, saw_plan and search_saw_savings](../topics/saw-plans-plan_saw_cuts-saw_plan-and-search_saw_savings.md)
- [Exploded views › Exploded views in drawings and export](../topics/exploded-views.md#exploded-views-in-drawings-and-export)
- [Update Link's preview and Re-attach](../topics/update-links-preview-and-re-attach.md)
- [Drawings in the design](../topics/drawings-in-the-design.md)
- [Drawings in the design › A sheet's setup](../topics/drawings-in-the-design.md#a-sheets-setup)
- [Drawings in the design › The `drawing` query: a drawing](../topics/drawings-in-the-design.md#the-drawing-query-a-drawing)
- [Drawings in the design › A drawing in the design file](../topics/drawings-in-the-design.md#a-drawing-in-the-design-file)
- [Drawing settings](../topics/drawing-settings.md)
- [Drawing settings › The dimensioning standard](../topics/drawing-settings.md#the-dimensioning-standard)
