# `cam_toolpaths`

Gives the toolpaths of a CAM setup's operations: their moves (or only how many there are), tools, spindle speeds and cut lengths.

A query of [CAM: setups, operations and machines › CAM setup and operation queries](../topics/cam-setups-operations-and-machines.md#cam-setup-and-operation-queries). Asked as `{"query": "cam_toolpaths", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `setup` |  |  |  |  |  |
| `operations` |  |  |  |  | (ids; all when left out) |
| `moves` |  |  |  |  | (`false`: each toolpath's number of moves in place of the list, no findings; true when left out) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "moves": false,
  "operations": [
    1,
    2
  ],
  "query": "cam_toolpaths",
  "setup": 1
}
```

## Result

`{setup, work, operations: [{id, name, state, toolpath: {moves: [{kind: rapid | line | arc, to, feed, center, ccw}]}, tool, spindle_rpm, cut_length, duration, bounds, work_offset, resolved_bottom, bottom_source, warnings, error}], findings, spatial_checks_skipped, checks_partial, spindle_nose}`: computed when asked, in work coordinates (`work` places them in the model); `findings` the machine check's (`{message, operation, at}`) of the operations that computed, with `checks_partial: true` when an operation failed or the program cannot be built ([the machine check](../topics/cam-posts-machines-and-tool-libraries.md#cam-machines-and-the-machine-check)); with `"moves": false` each `toolpath` is `{moves: <their number>}`, a lathe operation has no `turn_path`, `source_moves`, `work_toolpath` or `live.path`, the checks do not run (no `findings`, no `checks_partial`), and everything else is as in the full answer; the readouts Simulate shows in [Simulate's readouts](../topics/cam-stock-simulation.md#simulates-readouts)

## Also described in

- [CAM: an operation's fields › Automatic Bottom of a milling Contour and Drill](../topics/cam-an-operations-fields.md#automatic-bottom-of-a-milling-contour-and-drill)
- [CAM: 2D Chamfer](../topics/cam-2d-chamfer.md)
- [CAM: stock simulation › Simulate's readouts](../topics/cam-stock-simulation.md#simulates-readouts)
- [CAM: posts, machines and tool libraries › CAM: machines and the machine check](../topics/cam-posts-machines-and-tool-libraries.md#cam-machines-and-the-machine-check)
- [CAM: turning on a lathe › Lathe toolpaths, programs and simulation](../topics/cam-turning-on-a-lathe.md#lathe-toolpaths-programs-and-simulation)
- [CAM: Reverse Z on a lathe setup](../topics/cam-reverse-z-on-a-lathe-setup.md)
- [CAM: live tools on a lathe's C axis](../topics/cam-live-tools-on-a-lathes-c-axis.md)
- [CAM: the Y axis and the B head on a lathe](../topics/cam-the-y-axis-and-the-b-head-on-a-lathe.md)
- [CAM: the sub-spindle › Handing the part over to the sub-spindle](../topics/cam-the-sub-spindle.md#handing-the-part-over-to-the-sub-spindle)
- [CAM: the sub-spindle › Live tools on the sub-spindle](../topics/cam-the-sub-spindle.md#live-tools-on-the-sub-spindle)
- [CAM: the turret's body and the zones in the lathe check](../topics/cam-the-turrets-body-and-the-zones-in-the-lathe-check.md)
