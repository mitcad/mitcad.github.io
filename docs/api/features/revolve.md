# `revolve`

The profile may touch the axis.

A feature definition of type `revolve` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › revolve](../topics/feature-definitions.md#revolve).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `surface`, `curves` |  |  |  |  | a surface revolution, walls without caps (Surface modelling). |
| `axis` |  |  |  |  | a line reference: a sketch line `{"sketch": uid, "curve": "c4"}` (from its start to its end; any line, also a construction or centre line), an origin axis, a construction axis `"F7"`, a straight edge… |
| `extent` |  |  |  |  | (positive by the right hand rule about the axis direction): `{"type": "angle", "angle": a}` (one side; negative turns the other way), `{"type": "full"}`, `{"type": "symmetric", "angle": a}` (a to… |
| `object_links` |  |  |  |  | the body of another component that the `to_object` object is or is a face of, with where it is seen, `{"F2.b0": {"source": "O1", "target": "O2"}}`, as an extrusion's `object_links`: the body is read… |
| `operation`, `participants` |  |  |  |  | as for extrude. |

Lengths are in mm and angles in radians; every length, angle, count and factor is a value (a number or an expression). A blank Required means the reference does not say; `type` is always required.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "axis": "y",
    "extent": {
      "angle": 1.5708,
      "type": "angle"
    },
    "operation": "new_body",
    "profiles": [
      {
        "region": "r{c1[c4,c2],c2[c1,c3],c3[c2,c4],c4[c3,c1]}",
        "sketch": "F1"
      }
    ],
    "type": "revolve"
  }
}
```

## In the reference

```json
{"type": "revolve",
 "profiles": [{"sketch": "F1", "region": "r{c1[c4,c2],c2[c1,c3],c3[c2,c4],c4[c3,c1]}"}],
 "axis": "y",
 "extent": {"type": "angle", "angle": 1.5708},
 "operation": "new_body"}
```

- `surface`, `curves`: a surface revolution, walls without caps (Surface modelling).
- `axis`: a line reference: a sketch line `{"sketch": uid, "curve": "c4"}` (from its start to its end; any line, also a construction or centre line), an origin axis, a construction axis `"F7"`, a straight edge `{"body": b, "edge": e}` or a fixed axis. `project_axis: true` projects it into the sketch plane (`isProjectAxis` in .f3d designs).
- `extent` (positive by the right hand rule about the axis direction): `{"type": "angle", "angle": a}` (one side; negative turns the other way), `{"type": "full"}`, `{"type": "symmetric", "angle": a}` (a to each side, as .f3d designs measure it), `{"type": "two_sides", "angle1": a1, "angle2": a2}` (a1 not negative; a negative a2, ends side two past the profile: the turn runs from -a2 to a1, so a1 + a2 must be more than zero; not for a body face) or `{"type": "to_object", "object": <object>}` (the positive way to the first face of the object reached; with a body's `"through": true`, through the body to its last face, where the turn leaves it for the last time: the pieces of the turn are taken in the order of their angles about the axis up to the last one inside the body).
- `object_links`: the body of another component that the `to_object` object is or is a face of, with where it is seen, `{"F2.b0": {"source": "O1", "target": "O2"}}`, as an extrusion's `object_links`: the body is read in its component and moved into the revolution's coordinates by the occurrences' placements at its point of the timeline. Without a link another component's body fails the revolution; a link for a body that is not the object's is refused.
- `operation`, `participants`: as for extrude.
- The face is found by its topological name on every recompute; the feature depends on its body and on the features the name refers to. Extents `angle`, `full`, `symmetric` and `two_sides` (as for profiles: a negative single angle turns the other way, a side of nothing leaves one side); no `profiles`, `surface`, `curves`, `project_axis` or `to_object` (refused: `a revolution of a body face …`). A face that is gone, not planar, a mesh body's, names several faces, crosses the axis or has the axis through it fails the feature; no other profile is taken instead. Faces: `side(<edge>)` from each edge of the face off the axis (by the edge's name in the body, an edge without one by its index among the face's edges), `start(<face>)` and `end(<face>)` keyed by the stored face reference, as for profiles below; a full turn has no caps.

The profile may touch the axis. Regions that touch are united into one face before the turn (turned apart and fused, two parts of one surface that their shared edge cut in two were merged back into a face built wrong). A profile that straddles the axis line (an imported one: an edge on the axis with a part beyond it) is parted at the line and each part turns on its own side. An axis that passes through a profile is refused. Faces are named as an extrusion's (a face across two regions carries both their segments' names); a full turn has no caps. An edit that gives a revolution a second angle (Two Sides, Symmetric) or takes it away swaps `start(` and `end(` of its cap names in what refers to them, as an extrusion's edit between one side and two does.
