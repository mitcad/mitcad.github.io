# `cam_timeline`

Gives a milling setup's program as a timeline: every move's start time and duration in seconds, kind, feed and end point, the tool changes, retracts and spindle spin-up between operations, and the time per operation and per tool, without changing the design.

A query of [CAM: machine libraries edited in place and tool tables](../topics/cam-machine-libraries-edited-in-place-and-tool-tables.md). Asked as `{"query": "cam_timeline", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `setup` |  |  |  |  |  |
| `operations` |  |  |  |  | (ids; the whole setup when left out, as `cam_post`) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

The reference has no example of it.

## Result

`{setup, work_offset ("G54"…), machine_origin ([x, y, z] or null: machine = work + it), rapid_feed, total (s), tool_changes, operator_stops, operations: [{id, name, tool: {number, name}, spindle_rpm, start, link, duration, moves: [[start, duration, kind, feed, x, y, z]]}], events: [{kind: retract (z) / tool_change (tool, name, previous, change: manual/controller/program) / spin_up (rpm) / park, start, duration}], tools: [{number, name, duration, operations}]}`, with `earlier_left_out` for a selection. Seconds to the µs; kinds `rapid`, `line`, `plunge`, `arc`; work coordinates. An operation's `duration` (its moves after the first) is `cam_generate`'s, its `link` the first rapid from where the tool was (after a tool change: from above its first point at the safe height); no acceleration, tool changes 0 s (docs/cam.md "Simulation timeline"). A lathe setup (two axes; live tools and the sub-spindle refused in words): `turning: true`, `machine_origin` null, moves at `[x radius, 0, z]` with kinds `rapid`, `line`, `arc`, `thread` and two more columns `rpm`, `per_rev` (null for a rapid), feeds per revolution timed at the spindle's speed of the move, events `reposition` (`to`, the tool change position) before each tool change and at the end, the turret's change `controller`. Refused without a machine or while an operation fails

## Refusals and errors

- A lathe setup (two axes; live tools and the sub-spindle refused in words): `turning: true`, `machine_origin` null, moves at `[x radius, 0, z]` with kinds `rapid`, `line`, `arc`, `thread` and two more columns `rpm`, `per_rev` (null for a rapid), feeds per revolution timed at the spindle's speed of the move, events `reposition` (`to`, the tool change position) before each tool change and at the end, the turret's change `controller`.
- Refused without a machine or while an operation fails

## Also described in

- [CAM: Sort by Tool (PT3)](../topics/cam-sort-by-tool-pt3.md)
- [CAM: toolpath patterns (PT1)](../topics/cam-toolpath-patterns-pt1.md)
