# `cam_operation_add`

Adds an operation to a CAM setup.

A command of [CAM: setups, operations and machines › CAM setup and operation commands](../topics/cam-setups-operations-and-machines.md#cam-setup-and-operation-commands). Run as `{"cmd": "cam_operation_add", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `operation` | object |  |  | yes | The operation's fields: kind and tool needed; the optional values null to clear (model_reference {"section": "CAM: setups, operations and machines"}) |
| `setup` | integer or string |  |  | yes | The setup: its id (a number) or its name |
| `index` | integer |  |  | no | Its place in the setup's order; last when left out |

## Example

```json
{
  "cmd": "cam_operation_add",
  "operation": {
    "inputs": [
      {
        "kind": "region",
        "region": "r{c1[c4,c2],c2[c1,c3],c3[c2,c4],c4[c3,c1]}",
        "sketch": "F1"
      }
    ],
    "kind": {
      "type": "pocket"
    },
    "stepover": 2.5,
    "tool": 1
  },
  "setup": 1
}
```

## Result

operation (its id).

`{"operation": id}`; named `Pocket 2` and the like unless `name`; undo `Add CAM Operation`. Refused: a tool the setup's machine lacks, an input whose body or sketch is not at the marker, a field on an operation it is not for (in the words of its section), a ramp or helix on facing or drilling

## Refusals and errors

- Refused: a tool the setup's machine lacks, an input whose body or sketch is not at the marker, a field on an operation it is not for (in the words of its section), a ramp or helix on facing or drilling

## Also described in

- [Turn Threading from the thread table and the picked face](../topics/turn-threading-from-the-thread-table-and-the-picked-face.md)
- [CAM: setups, operations and machines › CAM setup and operation queries](../topics/cam-setups-operations-and-machines.md#cam-setup-and-operation-queries)
- [CAM: an operation's fields](../topics/cam-an-operations-fields.md)
- [CAM: Contour › Ramp down the contour](../topics/cam-contour.md#ramp-down-the-contour)
- [CAM: 2D Chamfer](../topics/cam-2d-chamfer.md)
- [CAM: Deburr](../topics/cam-deburr.md)
- [CAM: Adaptive Clearing](../topics/cam-adaptive-clearing.md)
- [CAM: Rest Machining](../topics/cam-rest-machining.md)
- [CAM: Drill and holes › Make Hole Operations](../topics/cam-drill-and-holes.md#make-hole-operations)
- [CAM: 3-axis operations](../topics/cam-3-axis-operations.md)
- [CAM: the sub-spindle › Live tools on the sub-spindle](../topics/cam-the-sub-spindle.md#live-tools-on-the-sub-spindle)
- [Router Edge milling](../topics/router-edge-milling.md)
- [CAM: Trace](../topics/cam-trace.md)
- [CAM: V-Carve](../topics/cam-v-carve.md)
- [CAM: V-Carve Clearance](../topics/cam-v-carve-clearance.md)
- [CAM: V-Carve's whole sketches, typed text and letters](../topics/cam-v-carves-whole-sketches-typed-text-and-letters.md)
- [Waterline Finishing's Ramp](../topics/waterline-finishings-ramp.md)
- [CAM: Horizontal Finishing](../topics/cam-horizontal-finishing.md)
- [CAM: Helical Bore](../topics/cam-helical-bore.md)
- [CAM: Thread Milling](../topics/cam-thread-milling.md)
