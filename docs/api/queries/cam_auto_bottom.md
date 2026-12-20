# `cam_auto_bottom`

Gives the depth a milling contour or drilling operation cuts to with its Bottom left empty, and where that depth comes from, before the operation is added or changed.

A query of [CAM: setups, operations and machines › CAM setup and operation queries](../topics/cam-setups-operations-and-machines.md#cam-setup-and-operation-queries). Asked as `{"query": "cam_auto_bottom", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `setup` |  |  |  |  | (id or name) |
| `operation` |  |  |  |  | (its fields as `cam_operation_add` takes them, `kind` needed; with `edited`, the changes as `cam_operation_edit` takes them) |
| `edited` |  |  |  |  | (the id of the saved operation the fields change; a new operation when left out) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "operation": {
    "kind": {
      "type": "pocket"
    },
    "tool": 1
  },
  "query": "cam_auto_bottom",
  "setup": 1
}
```

## Result

`{resolved_bottom, bottom_source}` (work Z in mm; `explicit`, `picked_floor`, `blind_hole`, `stock_cutout` or `legacy_stock_bottom`, the last with the saved operation's `warnings`); `{error}` when the picks do not establish a depth (the same words as Generate's); `{}` for other operations and on a lathe. Refused: an unknown setup or operation, a new operation without `kind` ([Automatic Bottom](../topics/cam-an-operations-fields.md#automatic-bottom-of-a-milling-contour-and-drill))

## Refusals and errors

- Refused: an unknown setup or operation, a new operation without `kind` ([Automatic Bottom](../topics/cam-an-operations-fields.md#automatic-bottom-of-a-milling-contour-and-drill))

## Also described in

- [CAM: an operation's fields › Automatic Bottom of a milling Contour and Drill](../topics/cam-an-operations-fields.md#automatic-bottom-of-a-milling-contour-and-drill)
- [CAM: an operation's fields › Automatic Bottom of a milling Contour and Drill › Auto Bottom of a contour on picked edges](../topics/cam-an-operations-fields.md#auto-bottom-of-a-contour-on-picked-edges)
