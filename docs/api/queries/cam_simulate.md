# `cam_simulate`

Simulates cutting a CAM setup's stock and gives the material left, the volume removed and the rapid moves that cut.

A query of [CAM: stock simulation](../topics/cam-stock-simulation.md). Asked as `{"query": "cam_simulate", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `setup` |  |  |  |  |  |
| `until` |  |  |  |  | (`{operation (id), move (index in its toolpath)}`; the end when left out) |
| `frames` |  |  |  |  | (moves to take snapshots after, at most 1000) |
| `resolution` | value | mm |  |  | (mm) |
| `max_nodes` |  |  |  |  |  |
| `tolerance` | value | mm |  |  | (thicknesses up to it count as none; 0.01 mm) |
| `result` |  |  |  | no | (`heights`, the default, or `remaining`) |
| `alone` |  |  |  |  | (LK0: also each operation run on its own from the uncut stock; false) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

The reference has no example of it.

## Result

`{setup, work, grid: {origin, step, nx, ny, bottom, top}, until (the last move cut), rapid_cuts: [{message, operation, move, leg, depth, at}], removed (mm³), lowest}`; with `alone`: `rapid_cuts_alone` (the same fields: each rapid that cuts the stock when its operation is the program's only one, from the uncut stock); with `heights`: `initial` and `heights` (runs before and after), `frames: [{operation, move, runs}]` (each the changes since the snapshot before, the first since `initial`) and `part` (runs; with bodies); with bodies: `remaining: {tolerance, max, mean, volume, area, thickest: [{at, model, thickness}], gouge, gouges, beside, beside_volume, part_nodes, beside_nodes}` (the places in work coordinates and in the model, the thickest first, apart by the smallest tool's diameter). Refused while an operation fails

## Refusals and errors

- Refused while an operation fails

## Also described in

- [2D Chamfer along a sloped edge chain](../topics/2d-chamfer-along-a-sloped-edge-chain.md)
- [CAM: toolpath patterns (PT1)](../topics/cam-toolpath-patterns-pt1.md)
- [CAM: turning on a lathe](../topics/cam-turning-on-a-lathe.md)
- [CAM: live tools on a lathe's C axis](../topics/cam-live-tools-on-a-lathes-c-axis.md)
- [CAM: the Y axis, the B head and the sub-spindle](../topics/cam-the-y-axis-the-b-head-and-the-sub-spindle.md)
- [CAM: live tools on the sub-spindle](../topics/cam-live-tools-on-the-sub-spindle.md)
- [CAM: the sub-spindle's body, its moving zones and a Z-only control](../topics/cam-the-sub-spindles-body-its-moving-zones-and-a-z-only-control.md)
- [CAM: the sub-spindle drawn in Simulate, the turret's body against it, its own profile](../topics/cam-the-sub-spindle-drawn-in-simulate-the-turrets-body-against-it-its-own-profile.md)
- [CAM: the zones and the turret drawn in Simulate, the turret against the main chuck and the fixed zones](../topics/cam-the-zones-and-the-turret-drawn-in-simulate-the-turret-against-the-main-chuck-and-the-fixed-zones.md)
- [CAM: manual G-code in a lathe setup](../topics/cam-manual-g-code-in-a-lathe-setup.md)
- [CAM: Turn Finishing into undercuts](../topics/cam-turn-finishing-into-undercuts.md)
- [Reverse Z on a lathe setup](../topics/reverse-z-on-a-lathe-setup.md)
- [CAM: Points profiles for turning](../topics/cam-points-profiles-for-turning.md)
- [CAM: Rest Machining from earlier operations](../topics/cam-rest-machining-from-earlier-operations.md)
- [CAM: A lathe job without a model end to end](../topics/cam-a-lathe-job-without-a-model-end-to-end.md)
- [CAM: machine libraries edited in place and tool tables](../topics/cam-machine-libraries-edited-in-place-and-tool-tables.md)
