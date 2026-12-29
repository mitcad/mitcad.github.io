# `cam_operation_auto`

Gives the values a new or edited milling operation takes for its empty fields, such as its heights, bottom, step down, feeds and stepover, with where each comes from, without changing the design.

A query of [CAM: setups, operations and machines › CAM setup and operation queries](../topics/cam-setups-operations-and-machines.md#cam-setup-and-operation-queries). Asked as `{"query": "cam_operation_auto", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `setup` |  |  |  |  | (id or name) |
| `operation` |  |  |  |  | (the id of the operation edited; a new one when left out) |
| `changes` |  |  |  |  | (the fields of `cam_operation_add`'s `operation`, a new one's with `kind` and `tool`; of `cam_operation_edit` for an edited one) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "changes": {
    "inputs": [
      {
        "body": "F1.b0",
        "face": "F2:bottom",
        "kind": "face"
      }
    ],
    "kind": {
      "type": "pocket"
    },
    "tool": 1
  },
  "query": "cam_operation_auto",
  "setup": 1
}
```

```json
{
  "changes": {},
  "operation": 4,
  "query": "cam_operation_auto",
  "setup": 1
}
```

## Result

`values`: `{field: entry}` for the fields that can be worked out ([Auto values](../topics/cam-an-operations-fields.md#auto-values-of-an-operations-empty-fields)). Refused only for a setup or operation that is not there, or a new operation without `kind` or `tool`

## Refusals and errors

- Refused only for a setup or operation that is not there, or a new operation without `kind` or `tool`

## Also described in

- [CAM: an operation's fields › Automatic Bottom of a milling Contour and Drill](../topics/cam-an-operations-fields.md#automatic-bottom-of-a-milling-contour-and-drill)
- [CAM: an operation's fields › Automatic Bottom of a milling Contour and Drill › Auto Bottom of a contour on picked edges](../topics/cam-an-operations-fields.md#auto-bottom-of-a-contour-on-picked-edges)
- [CAM: an operation's fields › Auto values of an operation's empty fields](../topics/cam-an-operations-fields.md#auto-values-of-an-operations-empty-fields)
- [CAM: 2D Chamfer](../topics/cam-2d-chamfer.md)
- [CAM: Deburr](../topics/cam-deburr.md)
- [CAM: Adaptive Clearing](../topics/cam-adaptive-clearing.md)
- [CAM: Drill and holes › Drilling](../topics/cam-drill-and-holes.md#drilling)
- [CAM: Drill and holes › The holes of a setup's bodies](../topics/cam-drill-and-holes.md#the-holes-of-a-setups-bodies)
- [CAM: posts, machines and tool libraries](../topics/cam-posts-machines-and-tool-libraries.md)
- [CAM: Trace](../topics/cam-trace.md)
- [CAM: V-Carve](../topics/cam-v-carve.md)
- [CAM: V-Carve Clearance](../topics/cam-v-carve-clearance.md)
- [CAM: Helical Bore › A Helical Bore's holes and their bottoms](../topics/cam-helical-bore.md#a-helical-bores-holes-and-their-bottoms)
- [CAM: Thread Milling › A Thread Milling's worked out values](../topics/cam-thread-milling.md#a-thread-millings-worked-out-values)
- [CAM: Slope Finishing](../topics/cam-slope-finishing.md)
- [The threads CAM reads from the design](../topics/the-threads-cam-reads-from-the-design.md)
