# `drawings`

Lists the design's drawings with their components and sheets.

A query of [Drawings in the design](../topics/drawings-in-the-design.md). Asked as `{"query": "drawings", …}`.

## Fields

none

## Example

```json
{
  "query": "drawings"
}
```

## Result

the design's drawings and cut sheets, each `drawing`, `name`, `kind` (`drawing` or `cut_sheet`), `component`, `component_name`, `exported`, `sheets`. A drawing's sheet: `name`, `size`, `views` (how many, its linked drawing views too), `frame` and `title_block` (whether its template draws them), `contents` (its views, each `view`, `type`, `parent`, `letter`, `label`, `hidden` and `annotations` (`annotation`, `type`, `hidden`), a base view of a Display State also `display_state` (its name) and `display_state_gone` (true when the design no longer has it), a model space view (a base view of the drawing's 2D model space) `"model_space": true` and `model_space_number` (the application names it Model Space View with that number, not Base View: [Model space view numbers](../topics/model-space-view-numbers.md)), its linked drawing views with `"type": "linked"`; a view out of date is marked, [Out-of-date views](../topics/views.md#out-of-date-views)), `items` (its own items on no view, each `annotation` and `type`: *The sheets' contents* below) and `out_of_date_views`; a cut sheet's one sheet: `name`, `size` (`600 x 300 mm`) and `views` (its parts)

## Also described in

- [Drawing Only designs](../topics/drawing-only-designs.md)
- [Drawings in the design › A drawing in the design file](../topics/drawings-in-the-design.md#a-drawing-in-the-design-file)
- [Drawing settings › The decimal separator](../topics/drawing-settings.md#the-decimal-separator)
- [Sheets](../topics/sheets.md)
- [Sheets › Sheet sizes](../topics/sheets.md#sheet-sizes)
- [The drawing book](../topics/the-drawing-book.md)
- [Views › Linked drawing views](../topics/views.md#linked-drawing-views)
- [Views › Out-of-date views](../topics/views.md#out-of-date-views)
- [Views › Hidden views](../topics/views.md#hidden-views)
- [Model space view numbers](../topics/model-space-view-numbers.md)
- [Views at the sheet's scale › The sheet's own scale](../topics/views-at-the-sheets-scale.md#the-sheets-own-scale)
- [Views moved to another sheet](../topics/views-moved-to-another-sheet.md)
- [Import and export › Export Drawing Pack › What a design offers a pack: pack_items](../topics/import-and-export.md#what-a-design-offers-a-pack-pack_items)
- [Cut sheets](../topics/cut-sheets.md)
- [Display States › Display States in renders and exports](../topics/display-states.md#display-states-in-renders-and-exports)
- [2D drafting: a block from a list or a file › `drafting_file_blocks` query](../topics/2d-drafting-a-block-from-a-list-or-a-file.md#drafting_file_blocks-query)
