# `cam_simulate`

Simulates cutting a CAM setup's stock and gives the material left, the volume removed and the rapid moves that cut.

A query of [CAM: setups, operations and machines › CAM setup and operation queries](../topics/cam-setups-operations-and-machines.md#cam-setup-and-operation-queries). Asked as `{"query": "cam_simulate", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `setup` |  |  |  |  |  |
| `until` |  |  |  |  | (`{operation (id), move (index in its toolpath), copy}`; the end when left out) |
| `frames` |  |  |  |  | (moves to take snapshots after, at most 1000) |
| `resolution` | value | mm |  |  | (mm) |
| `max_nodes` |  |  |  |  |  |
| `tolerance` | value | mm |  |  | (thicknesses up to it count as none; 0.01 mm) |
| `result` |  |  |  | no | (`heights`, the default, or `remaining`) |
| `alone` |  |  |  |  | (also each operation run on its own from the uncut stock; false) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "query": "cam_simulate",
  "resolution": 0.5,
  "setup": 1
}
```

## Result

`{setup, work, grid: {origin, step, nx, ny, bottom, top}, until (the last move cut), rapid_cuts: [{message, operation, move, leg, depth, at}], loose_pieces: [{message, size: [w, h], at: [x, y], area (mm²), operation}] (the pieces cut free with nothing holding them; `operation`, the one that frees it, when known), removed (mm³), lowest}`; with `alone`: `rapid_cuts_alone` (the same fields: each rapid that cuts the stock when its operation is the program's only one, from the uncut stock); with `heights`: `initial` and `heights` (runs before and after), `frames: [{operation, move, runs}]` (each the changes since the snapshot before, the first since `initial`) and `part` (runs; with bodies); with bodies: `remaining: {tolerance, max, mean, volume, area, thickest: [{at, model, thickness}], gouge, gouges, beside, beside_volume, part_nodes, beside_nodes}` (the places in work coordinates and in the model, the thickest first, apart by the smallest tool's diameter); a pattern's operations' rows and places carry `copy`. Refused while an operation fails ([stock simulation](../topics/cam-stock-simulation.md))

## Refusals and errors

- Refused while an operation fails ([stock simulation](../topics/cam-stock-simulation.md))

## Also described in

- [CAM: 2D Chamfer](../topics/cam-2d-chamfer.md)
- [CAM: Rest Machining](../topics/cam-rest-machining.md)
- [CAM: toolpath patterns and Sort by Tool › Toolpath patterns](../topics/cam-toolpath-patterns-and-sort-by-tool.md#toolpath-patterns)
- [CAM: stock simulation](../topics/cam-stock-simulation.md)
- [CAM: posts, machines and tool libraries](../topics/cam-posts-machines-and-tool-libraries.md)
- [CAM: turning on a lathe › Lathe toolpaths, programs and simulation](../topics/cam-turning-on-a-lathe.md#lathe-toolpaths-programs-and-simulation)
- [CAM: points profiles for turning › A lathe setup without bodies](../topics/cam-points-profiles-for-turning.md#a-lathe-setup-without-bodies)
- [CAM: Reverse Z on a lathe setup](../topics/cam-reverse-z-on-a-lathe-setup.md)
- [CAM: live tools on a lathe's C axis](../topics/cam-live-tools-on-a-lathes-c-axis.md)
- [CAM: the Y axis and the B head on a lathe](../topics/cam-the-y-axis-and-the-b-head-on-a-lathe.md)
- [CAM: the sub-spindle](../topics/cam-the-sub-spindle.md)
- [CAM: the sub-spindle › Live tools on the sub-spindle](../topics/cam-the-sub-spindle.md#live-tools-on-the-sub-spindle)
- [CAM: the sub-spindle › The sub-spindle's body and its moving zones](../topics/cam-the-sub-spindle.md#the-sub-spindles-body-and-its-moving-zones)
- [CAM: the sub-spindle › Operations on the main spindle after the sub-spindle's](../topics/cam-the-sub-spindle.md#operations-on-the-main-spindle-after-the-sub-spindles)
- [CAM: the turret's body and the zones in the lathe check](../topics/cam-the-turrets-body-and-the-zones-in-the-lathe-check.md)
