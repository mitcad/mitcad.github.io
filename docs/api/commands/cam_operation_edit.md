# `cam_operation_edit`

Changes a CAM operation's fields.

A command of [CAM: setups, operations and machines](../topics/cam-setups-operations-and-machines.md). Run as `{"cmd": "cam_operation_edit", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `changes` | object |  |  | yes | The fields to set; the optional values null to clear (model_reference {"section": "CAM: setups, operations and machines"}) |
| `operation` | integer |  |  | yes | The operation's id |

## Example

```json
{
  "changes": {
    "tabs": null,
    "tool": 2
  },
  "cmd": "cam_operation_edit",
  "operation": 4
}
```

## Result

`{}`; undo `Edit CAM Operation`. `{"visible"}` alone is the operation's eye (S4b; default true, the file writes it only when false): its toolpath drawn in the view, one undo step named as a body's eye (`Hide Adaptive 1`, `Show Adaptive 1`), nothing checked and no toolpath out of date; a hidden operation still posts and simulates; `cam_setups` reports it when false

## In the reference

- **Automatic bottom for milling Contour and Drill:** an explicit `depths.bottom` always takes precedence. For a new operation, an empty bottom uses a common selected floor for Contour or a common identifiable blind-hole depth for Drill. An Outside Contour of the stock outline or a body's exterior top outline cuts to stock bottom. An Inside or Outside Contour whose inputs are all edges forming closed outlines takes the depth of the opening beside them (see the section "Auto Bottom of a contour on picked edges" at the end). If the picks do not establish a single safe depth, set an explicit bottom. A saved operation without `auto_bottom_from_selection: true` keeps the legacy stock-bottom behavior. Set that field in `cam_operation_edit` to opt in. Leaving the field out of an edit preserves the saved setting.

## Also described in

- [CAM: ramp down the contour](../topics/cam-ramp-down-the-contour.md)
- [A Contour's outlines each on its own side](../topics/a-contours-outlines-each-on-its-own-side.md)
- [Pocket finishing, finishing stepdowns, floor stock and Stock Contours](../topics/pocket-finishing-finishing-stepdowns-floor-stock-and-stock-contours.md)
- [Adaptive Clearing's settings](../topics/adaptive-clearings-settings.md)
- [Router Edge milling](../topics/router-edge-milling.md)
- [Adaptive Clearing's Both Ways and the Ramp settings](../topics/adaptive-clearings-both-ways-and-the-ramp-settings.md)
- [CAM: Feed Height (LK4a)](../topics/cam-feed-height-lk4a.md)
- [CAM: setups, operations and machines](../topics/cam-setups-operations-and-machines.md)
- [CAM: the holes of a setup's bodies (H1a)](../topics/cam-the-holes-of-a-setups-bodies-h1a.md)
- [CAM: 3-axis operations](../topics/cam-3-axis-operations.md)
- [CAM: live tools on the sub-spindle](../topics/cam-live-tools-on-the-sub-spindle.md)
- [Turn Threading from the thread table and the picked face](../topics/turn-threading-from-the-thread-table-and-the-picked-face.md)
- [CAM: the Auto Bottom of an operation before it is kept](../topics/cam-the-auto-bottom-of-an-operation-before-it-is-kept.md)
- [CAM: the values of a milling operation's empty fields](../topics/cam-the-values-of-a-milling-operations-empty-fields.md)
- [CAM: Adaptive Clearing's maximum engagement, no stepover](../topics/cam-adaptive-clearings-maximum-engagement-no-stepover.md)
- [CAM: machine libraries edited in place and tool tables](../topics/cam-machine-libraries-edited-in-place-and-tool-tables.md)
- [CAM: an operation's notes (B4)](../topics/cam-an-operations-notes-b4.md)
