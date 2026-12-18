# `cam_operation_add`

Adds an operation to a CAM setup.

A command of [CAM: setups, operations and machines](../topics/cam-setups-operations-and-machines.md). Run as `{"cmd": "cam_operation_add", …}`.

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

`{"operation": id}`; named `Pocket 2` and the like unless `name`; undo `Add CAM Operation`. Refused: a tool the setup's machine lacks, an input whose body or sketch is not at the marker, tabs on another than a contour, a ramp or helix on facing or drilling

## Refusals and errors

- Refused: a tool the setup's machine lacks, an input whose body or sketch is not at the marker, tabs on another than a contour, a ramp or helix on facing or drilling

## Also described in

- [CAM: ramp down the contour](../topics/cam-ramp-down-the-contour.md)
- [A Contour's outlines each on its own side](../topics/a-contours-outlines-each-on-its-own-side.md)
- [Pocket finishing, finishing stepdowns, floor stock and Stock Contours](../topics/pocket-finishing-finishing-stepdowns-floor-stock-and-stock-contours.md)
- [Adaptive Clearing's settings](../topics/adaptive-clearings-settings.md)
- [Router Edge milling](../topics/router-edge-milling.md)
- [Adaptive Clearing's Both Ways and the Ramp settings](../topics/adaptive-clearings-both-ways-and-the-ramp-settings.md)
- [2D Chamfer along a sloped edge chain](../topics/2d-chamfer-along-a-sloped-edge-chain.md)
- [CAM: Feed Height (LK4a)](../topics/cam-feed-height-lk4a.md)
- [CAM: 3-axis operations](../topics/cam-3-axis-operations.md)
- [CAM: live tools on the sub-spindle](../topics/cam-live-tools-on-the-sub-spindle.md)
- [Turn Threading from the thread table and the picked face](../topics/turn-threading-from-the-thread-table-and-the-picked-face.md)
- [CAM: Rest Machining from earlier operations](../topics/cam-rest-machining-from-earlier-operations.md)
- [CAM: the Auto Bottom of an operation before it is kept](../topics/cam-the-auto-bottom-of-an-operation-before-it-is-kept.md)
- [CAM: the values of a milling operation's empty fields](../topics/cam-the-values-of-a-milling-operations-empty-fields.md)
- [CAM: Adaptive Clearing's maximum engagement, no stepover](../topics/cam-adaptive-clearings-maximum-engagement-no-stepover.md)
- [CAM: an operation's notes (B4)](../topics/cam-an-operations-notes-b4.md)
