# `edge_frame`

`EdgeFrame<n>` is a feature of the component that places the member (the BUILD host): two frames along a straight edge on a planar face, `<feature>:mount(start)` and `<feature>:mount(end)`, which…

A feature definition of type `edge_frame` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [BUILD: timber construction › edge_frame](../topics/build-timber-construction.md#edge_frame).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `start_angle`, `end_angle` |  |  |  |  | (angles): at an end whose joint is `corner`, the shared miter's cut angle, measured from both lines at every evaluation into the feature's own reference parameter (as a bound length's): half the turn… |
| `start_trim`, `end_trim` |  |  |  |  | that end is where a face cuts the member; its offset and its joint are not used then ([Ends trimmed to a face](../topics/ends-trimmed-to-a-face.md)). |

Lengths are in mm and angles in radians; every length, angle, count and factor is a value (a number or an expression). A blank Required means the reference does not say; `type` is always required.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "edge": {
      "body": "F2.b0",
      "edge": "E{F2:side0|F2:top}"
    },
    "end": 20,
    "face": {
      "body": "F2.b0",
      "face": "F2:top"
    },
    "inset": 10,
    "lift": 5,
    "occurrence": "O3",
    "start": 50,
    "type": "edge_frame"
  }
}
```

## In the reference

```json
{"type": "edge_frame", "occurrence": "O3",
 "edge": {"body": "F2.b0", "edge": "E{F2:side0|F2:top}"},
 "face": {"body": "F2.b0", "face": "F2:top"},
 "inset": 10, "start": 50, "end": 20, "lift": 5}
```

`EdgeFrame<n>` is a feature of the component that places the member (the BUILD host): two frames along a straight edge on a planar face, `<feature>:mount(start)` and `<feature>:mount(end)`, which joints and bound lengths name as a derived part's frames (`{"mount": "F9:mount(start)"}`). `occurrence`, `edge`, `face` and the offsets `inset`, `start`, `end` and `lift` (lengths, 0 when left out) are as `along`'s above. The edge and the face are geometry of the component the path ends in, taken into the feature's component through the occurrences' placements at its point of the timeline, as a bound length's are, and where a flexible occurrence on the path has them. A sketch line, and the lines its ends meet, are that component's too; a line of any other component is refused in words. When Replace Component's replacement has no counterpart of such a line, the feature stays and fails, saying so.

- Both frames have z along the edge from its start to its end, x across the face away from the edge and y the face's outward normal. `start` is at the edge's start moved `start` along it, `end` at its end moved `end` back along it; both are moved `inset` along x and `lift` along y. The distance between them along z is the edge's length less `start` and `end`.
- It fails in words for a curved edge, a face that is not planar, an edge not parallel to the face, offsets that leave no length, and a lost edge or face. Its frames are not stored with the results (evaluated again when a design opens), as a derived part's are not.
- Along a sketch line: `edge` is one line of a planar or a 3D sketch and `face` is left out. Both frames have z along the line from its start to its end (`"reversed": true`: from its end to its start), y the sketch's normal square to the line (a 3D sketch's line: the component's Z square to it, its Y for a line along Z) and x `y × z`; `inset` and `lift` move them along x and y. An arc, a circle, an ellipse or a spline fails it in words: members go along straight lines only.
- Along a sketch line, `start_meets` and `end_meets` ([Joint conditions](../topics/build-profile-assemblies.md#joint-conditions)) keep the joint the member's end A (at `start`) or end B (at `end`) is in: `{"to", "edge", "section", "own"}`. `to` is `near_side` (the end's section middle on the side of the other member facing it), `far_side` (on its far side) or `corner` (a shared miter's long point: the end square to its line through the point where the outer sides of both members cross; the other member's end there is its line's end nearer this one); `edge` the other member's sketch line, in the same component; `section` and `own` the other member's and this one's section across their lines, `[x min, x max, y min, y max]` in mm in the frame of each line as it runs from its start to its end (x and y as above, `reversed` left out). The end is worked out from both lines at every evaluation and `start` or `end` adds to it; a line along the other one fails the feature in words.
- `start_angle` and `end_angle` (angles): at an end whose joint is `corner`, the shared miter's cut angle, measured from both lines at every evaluation into the feature's own reference parameter (as a bound length's): half the turn from the member's way out of the corner into the other member's line, so both members are cut on the corner's bisector. The member's derived part takes it as the end's cut angle (`ends.a.angle` or `ends.b.angle` naming the parameter). A new one is given its first value as a number; a parameter of another feature or a user parameter is refused. At an end that is not `corner` it is not measured and keeps its last value.
- `start_trim` and `end_trim`: that end is where a face cuts the member; its offset and its joint are not used then ([Ends trimmed to a face](../topics/ends-trimmed-to-a-face.md)).
