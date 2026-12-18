# `cam_toolpaths`

Gives the toolpaths of a CAM setup's operations: their moves, tools, spindle speeds and cut lengths.

A query of [CAM: setups, operations and machines](../topics/cam-setups-operations-and-machines.md). Asked as `{"query": "cam_toolpaths", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `setup` |  |  |  |  |  |
| `operations` |  |  |  |  | (ids; all when left out) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

The reference has no example of it.

## Result

`{setup, work, operations: [{id, name, state, toolpath: {moves: [{kind: rapid | line | arc, to, feed, center, ccw}]}, tool, spindle_rpm, cut_length, duration, bounds, error}], findings, spatial_checks_skipped}`: computed now, in work coordinates (`work` places them in the model); `findings` the machine check's (`{message, operation, at}`) when every operation computed

## In the reference

- **Milling machine check:** An assigned machine's spindle and feed limits are checked for computed programs. With the optional `placement` (`[x, y, z]`, the machine position of work zero in mm), the check also covers travel and keep-out zones. Both `cam_generate` and `cam_toolpaths` report `spatial_checks_skipped` for milling setups; it is true when an assigned milling machine has no setup placement. `wcs` places the work frame in the design.

Successful milling Contour and Drill entries in `cam_generate` and `cam_toolpaths` include `resolved_bottom` (work Z in mm) and `bottom_source` (`explicit`, `picked_floor`, `blind_hole`, `stock_cutout` or `legacy_stock_bottom`). A legacy fallback also returns `warnings` on that operation. Preview and posting use the same depth calculation.

## Also described in

- [Simulate's moves and readouts in `cam_toolpaths`](../topics/simulates-moves-and-readouts-in-cam_toolpaths.md)
- [2D Chamfer along a sloped edge chain](../topics/2d-chamfer-along-a-sloped-edge-chain.md)
- [CAM: setups, operations and machines](../topics/cam-setups-operations-and-machines.md)
- [CAM: turning on a lathe](../topics/cam-turning-on-a-lathe.md)
- [CAM: live tools on a lathe's C axis](../topics/cam-live-tools-on-a-lathes-c-axis.md)
- [CAM: the Y axis, the B head and the sub-spindle](../topics/cam-the-y-axis-the-b-head-and-the-sub-spindle.md)
- [CAM: live tools on the sub-spindle](../topics/cam-live-tools-on-the-sub-spindle.md)
- [CAM: the sub-spindle's body, its moving zones and a Z-only control](../topics/cam-the-sub-spindles-body-its-moving-zones-and-a-z-only-control.md)
- [Reverse Z on a lathe setup](../topics/reverse-z-on-a-lathe-setup.md)
