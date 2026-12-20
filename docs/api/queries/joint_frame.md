# `joint_frame`

Gives the frame a joint origin on some geometry gives at the timeline marker, in a component's coordinates: where a joint on that geometry would sit.

A query of [Joints › Joint commands and queries](../topics/joints.md#joint-commands-and-queries). Asked as `{"query": "joint_frame", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `occurrence` |  |  |  |  | (a path from `component`, uids or names; empty: its own geometry) |
| `geometry` |  |  |  |  |  |
| `direction` |  |  |  |  |  |
| `frame_override` |  |  |  |  |  |
| `component` |  |  |  |  | (the root when left out) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "geometry": {
    "body": "F2.b0",
    "face": "F2:end_b"
  },
  "occurrence": "O1",
  "query": "joint_frame"
}
```

## Result

the frame the origin gives at the marker, placed by the path into `component`'s coordinates: `origin`, `x_axis`, `y_axis`, `z_axis`; `component` (the one the path ends in) and `local` (the frame in its coordinates); refused for geometry of another component than the path's

## Refusals and errors

- the frame the origin gives at the marker, placed by the path into `component`'s coordinates: `origin`, `x_axis`, `y_axis`, `z_axis`; `component` (the one the path ends in) and `local` (the frame in its coordinates); refused for geometry of another component than the path's

## Also described in

- [Joints › Joint origins › Origins on a point aimed along a direction](../topics/joints.md#origins-on-a-point-aimed-along-a-direction)
- [Flexible subassemblies › Where the occurrences inside a flexible occurrence are](../topics/flexible-subassemblies.md#where-the-occurrences-inside-a-flexible-occurrence-are)
