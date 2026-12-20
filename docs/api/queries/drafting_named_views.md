# `drafting_named_views`

Lists a drawing's 2D drafting named views: each one's name, space (the model space or a sheet's paper space), middle, height, width and window, twist, saved UCS, category, description and layer state, and the model space's active view, the window the Model tab opens on.

A query of [2D drafting › 2D drafting: named views › `drafting_named_views`](../topics/2d-drafting.md#drafting_named_views). Asked as `{"query": "drafting_named_views", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "drawing": "D1",
  "query": "drafting_named_views"
}
```

## Refusals and errors

- The command line's **View** (`view`, alias `V`) asks for *?* (a report of the views, a group each), *Delete*, *Restore*, *Save* or *Window*, the names offered from the drawing's views: *Save* saves the window shown (`drafting_command_line` takes it as `shown`, two corners in the space's coordinates; without it *Save* is refused with a hint to use *Window*), *Window* a name and two corners, both with the place's UCS and refused in a viewport; *Restore* changes nothing in the drawing and answers the view change `{"change": "restore", "name", "paper"?, "min", "max", "sheet"?}` (`sheet` the paper space's sheet), which the application shows as Zoom's window, switching to the view's Model tab or sheet; Zoom Previous gives the view before it back.

## In the reference

- The query `drafting_named_views` `{drawing}` answers `views` (each `name`, `handle`, `space` `model` or `paper`, `sheet` of a paper space view, `center`, `height`, `width`, `window` as its two corners, `twist` in radians, `ucs` with `origin` and `angle`, and `category`, `description` and `layer_state` where set) and `active` (the active view's window as a view's, `null` for the extents). For example `{"query": "drafting_named_views", "drawing": "D1"}`.
- **Restoring** a view is the application's: it shows the window the query gives on the view's own space. The command line's **View** (`view`, alias `V`) asks for *?* (a report of the views, a group each), *Delete*, *Restore*, *Save* or *Window*, the names offered from the drawing's views: *Save* saves the window shown (`drafting_command_line` takes it as `shown`, two corners in the space's coordinates; without it *Save* is refused with a hint to use *Window*), *Window* a name and two corners, both with the place's UCS and refused in a viewport; *Restore* changes nothing in the drawing and answers the view change `{"change": "restore", "name", "paper"?, "min", "max", "sheet"?}` (`sheet` the paper space's sheet), which the application shows as Zoom's window, switching to the view's Model tab or sheet; Zoom Previous gives the view before it back.
- `drafting_export_dxf` takes `active_view` (two corners in the model space): written as the file's active view, the drawing unchanged.

**DXF and DWG.** A `VIEW` record is read as a named view when it looks straight down the z axis (11 to 31), is not a perspective view (71's bit 1) and its UCS, where it has one (72, 110 to 132), lies in the drawing's plane: its middle (10, 20) is in display coordinates from its target (12, 22), turned by its twist (50); 70's bit 1 marks a paper space view, whose numbers are in the drawing's unit. Another view (a 3D one) is kept as the file has it. The record's other groups are kept and written back in its order; which sheet a paper space view is of (by its layout's name), its category, description and layer state are MitCad's extended data `MITCAD_VIEW` (`SHEET`, `CATEGORY`, `DESCRIPTION`, `LAYER_STATE`); a paper space view without it is the active layout's. The views are written in every DXF version the writer writes, the groups R2007 brought left out of an older version. The active view is read from the first `*ACTIVE` viewport (12, 22 from 17, 27 turned by 51; 40 its height, 41 its aspect) and written over it. A `.dwg` file's views come through the same reader: `mitcad-dwg` decodes the view records (from R2000 with their UCS, from R2007 their lighting, background, visual style and sun) into these groups; a record whose data it does not know is left out as before. Writing the view table into a `.dwg` is the DWG writer's.

Saved form: `tables.views` (each `handle`, `name`, `paper` for a paper space view, `window` with `center`, `height`, `width`, `twist`, `ucs`, `layer_state`, `category`, `description`, `groups` as read) and `tables.active_view`, both left out while empty: an older drawing loads as it was.
