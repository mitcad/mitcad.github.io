# `align`

An align moves bodies rigidly so that a point, an axis or a plane of theirs lands on another; it keeps the geometry, so the alignment follows edits.

A feature definition of type `align` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › align](../topics/feature-definitions.md#align).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `bodies` |  |  |  |  | the bodies to move. |
| `from`, `to` |  |  |  |  | each `{"type": "point", "point": …}`, `{"type": "axis", "axis": …}` or `{"type": "plane", "plane": …}`: |
| `flip` | boolean |  | `false` | no | (default false): turns the moved geometry over (directions and normals the same way). |
| `angle` | value | rad |  | no | (radians, optional): turns the bodies about the target axis or normal. |

Lengths are in mm and angles in radians; every length, angle, count and factor is a value (a number or an expression). A blank Required means the reference does not say; `type` is always required.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "angle": 0,
    "bodies": [
      "F2.b0"
    ],
    "flip": false,
    "from": {
      "plane": {
        "body": "F2.b0",
        "face": "F2:start(…)"
      },
      "type": "plane"
    },
    "to": {
      "plane": "xy",
      "type": "plane"
    },
    "type": "align"
  }
}
```

## In the reference

An align moves bodies rigidly so that a point, an axis or a plane of theirs lands on another; it keeps the geometry, so the alignment follows edits.

```json
{"type": "align", "bodies": ["F2.b0"],
 "from": {"type": "plane", "plane": {"body": "F2.b0", "face": "F2:start(…)"}},
 "to": {"type": "plane", "plane": "xy"}, "flip": false, "angle": 0}
```

- `bodies`: the bodies to move.
- `from`, `to`: each `{"type": "point", "point": …}`, `{"type": "axis", "axis": …}` or `{"type": "plane", "plane": …}`:
  - a point goes onto a point, onto the nearest point of a line, or onto a plane along the plane's normal only, so that it does not move sideways;
  - an axis goes onto an axis: the direction turns onto the target direction and the axis's point onto the target line (circle centres meet);
  - a plane goes onto a plane with the normals opposite (faces against each other) and the origins together (a face's origin is its middle, its axes the face's usual ones).
- `flip` (default false): turns the moved geometry over (directions and normals the same way).
- `angle` (radians, optional): turns the bodies about the target axis or normal.

An align moves the whole way; to move along one axis only, use a `move` by `point_to_point` with `along` ([Point to Point along one axis](../topics/feature-definitions.md#point-to-point-along-one-axis)). Like a move without copy, an align places the bodies as a location on their own shapes and turns their own directions with them ([Directions of a moved body](../topics/directions-of-a-moved-body.md)).
