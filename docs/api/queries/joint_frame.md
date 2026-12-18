# `joint_frame`

Gives the frame a joint origin on some geometry gives at the timeline marker, in a component's coordinates: where a joint on that geometry would sit.

A query of [Joints › Commands and queries](../topics/joints.md#commands-and-queries). Asked as `{"query": "joint_frame", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `occurrence` |  |  |  |  | (a path from `component`, uids or names; empty: its own geometry) |
| `geometry` |  |  |  |  |  |
| `frame_override` |  |  |  |  |  |
| `component` |  |  |  |  | (the root when left out) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

The reference has no example of it.

## Result

the frame the origin gives at the marker, placed by the path into `component`'s coordinates: `origin`, `x_axis`, `y_axis`, `z_axis`; `component` (the one the path ends in) and `local` (the frame in its coordinates); refused for geometry of another component than the path's

## Refusals and errors

- the frame the origin gives at the marker, placed by the path into `component`'s coordinates: `origin`, `x_axis`, `y_axis`, `z_axis`; `component` (the one the path ends in) and `local` (the frame in its coordinates); refused for geometry of another component than the path's

## Also described in

- [Joints › Flexible subassemblies](../topics/joints.md#flexible-subassemblies)
- [A joint origin on a point aimed along a direction](../topics/a-joint-origin-on-a-point-aimed-along-a-direction.md)
