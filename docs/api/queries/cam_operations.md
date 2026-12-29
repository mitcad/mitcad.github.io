# `cam_operations`

Lists the operations of a CAM setup.

A query of [CAM: setups, operations and machines › CAM setup and operation queries](../topics/cam-setups-operations-and-machines.md#cam-setup-and-operation-queries). Asked as `{"query": "cam_operations", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `setup` |  |  |  |  |  |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "query": "cam_operations",
  "setup": 1
}
```

## Result

`{setup, operations}` as `cam_setups` gives them

## Also described in

- [CAM: setups, operations and machines › Values, ids and messages](../topics/cam-setups-operations-and-machines.md#values-ids-and-messages)
- [CAM: setups, operations and machines › Out of date, failed operations and a setup's error](../topics/cam-setups-operations-and-machines.md#out-of-date-failed-operations-and-a-setups-error)
- [CAM: Contour › A Contour's outlines and their sides](../topics/cam-contour.md#a-contours-outlines-and-their-sides)
- [CAM: the sub-spindle › Operations on the main spindle after the sub-spindle's](../topics/cam-the-sub-spindle.md#operations-on-the-main-spindle-after-the-sub-spindles)
- [CAM: V-Carve's whole sketches, typed text and letters](../topics/cam-v-carves-whole-sketches-typed-text-and-letters.md)
- [CAM: Copies of operations and setups](../topics/cam-copies-of-operations-and-setups.md)
- [The threads CAM reads from the design](../topics/the-threads-cam-reads-from-the-design.md)
