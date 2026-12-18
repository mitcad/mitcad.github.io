# `cam_auto_bottom`

Gives the depth a milling contour or drilling operation cuts to with its Bottom left empty, and where that depth comes from, before the operation is added or changed.

A query of [CAM: the Auto Bottom of an operation before it is kept](../topics/cam-the-auto-bottom-of-an-operation-before-it-is-kept.md). Asked as `{"query": "cam_auto_bottom", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `setup` |  |  |  |  | (id or name) |
| `operation` |  |  |  |  | (its fields as `cam_operation_add` takes them, `kind` needed; with `edited`, the changes as `cam_operation_edit` takes them) |
| `edited` |  |  |  |  | (the id of the saved operation the fields change; a new operation when left out) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

The reference has no example of it.

## Result

`{resolved_bottom, bottom_source}` (work Z in mm; `explicit`, `picked_floor`, `blind_hole`, `stock_cutout` or `legacy_stock_bottom`, the last with the saved operation's `warnings`); `{error}` when the picks do not establish a depth (the same words as Generate's); `{}` for other operations and on a lathe. Refused: an unknown setup or operation, a new operation without `kind`

## Refusals and errors

- Refused: an unknown setup or operation, a new operation without `kind`

## In the reference

The `cam_auto_bottom` query gives the depth a milling Contour or Drill cuts to with its Bottom left empty, as Generate, the toolpath preview and the post resolve it (see "Automatic bottom for milling Contour and Drill" in the CAM section), for an operation that is not added or changed yet: the operation panels show the same depth in the empty Bottom field, read with `cam_operation_auto` (below). Nothing is changed.

## Also described in

- [Auto Bottom of a contour on picked edges](../topics/auto-bottom-of-a-contour-on-picked-edges.md)
- [CAM: the Auto Bottom of an operation before it is kept](../topics/cam-the-auto-bottom-of-an-operation-before-it-is-kept.md)
