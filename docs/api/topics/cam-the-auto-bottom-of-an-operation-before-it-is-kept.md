# CAM: the Auto Bottom of an operation before it is kept

The `cam_auto_bottom` query gives the depth a milling Contour or Drill cuts to with its Bottom left empty, as Generate, the toolpath preview and the post resolve it (see "Automatic bottom for milling Contour and Drill" in the CAM section), for an operation that is not added or changed yet: the operation panels show the same depth in the empty Bottom field, read with `cam_operation_auto` (below). Nothing is changed.

| Query | Fields | Result |
|---|---|---|
| `cam_auto_bottom` | `setup` (id or name), `operation` (its fields as `cam_operation_add` takes them, `kind` needed; with `edited`, the changes as `cam_operation_edit` takes them), `edited` (the id of the saved operation the fields change; a new operation when left out) | `{resolved_bottom, bottom_source}` (work Z in mm; `explicit`, `picked_floor`, `blind_hole`, `stock_cutout` or `legacy_stock_bottom`, the last with the saved operation's `warnings`); `{error}` when the picks do not establish a depth (the same words as Generate's); `{}` for other operations and on a lathe. Refused: an unknown setup or operation, a new operation without `kind` |

A new milling Contour or Drill resolves from its picks; a saved one without `auto_bottom_from_selection` keeps the stock bottom until the fields set it to `true`.
