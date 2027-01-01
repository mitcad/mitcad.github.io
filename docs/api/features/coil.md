# `coil`

A circular section may be as large as the pitch (within 1e-6 mm): a closed winding, whose turns touch along a line and stay one valid solid.

A feature definition of type `coil` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › coil](../topics/feature-definitions.md#coil).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `plane` |  |  |  |  | an origin plane, a construction plane or a planar face; `center` in its coordinates. |
| `helix` |  |  |  |  | `revolutions_and_height`, `revolutions_and_pitch`, `height_and_pitch`, or `spiral` (`revolutions`, `pitch`: flat, growing `pitch` in radius per turn). |
| `angle` |  |  |  |  | a cone, positive widening as it rises (not for a spiral). |
| `section` |  |  |  | no | `circular`, `square`, `triangular_external` (a corner pointing out) or `triangular_internal`; `section_size` the diameter of the circle, the side of the square or the height of the triangle (its radial extent). |
| `start`, `end` | value | rad |  | no | (optional), each `{"transition_angle": a, "flat_angle": b}` as a helix's: over the flat part the section turns without rising (the start's on the plane), over the transition the pitch changes… |
| `start_setback`, `end_setback` |  |  |  | no | (optional): how far the coil is cut back from each of its original ends, with their flat parts and transitions, one of `{"angle": a}` (the angle turned), `{"arc_length": l}` (along the way of the… |
| `operation`, `participants` |  |  |  |  | as for extrude; mesh bodies are refused as participants ([Mesh bodies in surface operations](../topics/feature-definitions.md#mesh-bodies-in-surface-operations)). |

Lengths are in mm and angles in radians; every length, angle, count and factor is a value (a number or an expression). A blank Required means the reference does not say; `type` is always required.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "angle": 0,
    "center": [
      0,
      0
    ],
    "clockwise": false,
    "diameter": 40,
    "helix": {
      "pitch": 10,
      "revolutions": 3,
      "type": "revolutions_and_pitch"
    },
    "operation": "new_body",
    "plane": "xy",
    "section": "circular",
    "section_position": "on_center",
    "section_size": 4,
    "type": "coil"
  }
}
```

## In the reference

```json
{"type": "coil", "plane": "xy", "center": [0, 0], "diameter": 40,
 "helix": {"type": "revolutions_and_pitch", "revolutions": 3, "pitch": 10},
 "angle": 0, "clockwise": false, "section": "circular",
 "section_position": "on_center", "section_size": 4, "operation": "new_body"}
```

- `plane`: an origin plane, a construction plane or a planar face; `center` in its coordinates. The axis is the plane's normal; the coil starts on the plane on the side the plane's x axis points to and turns counter-clockwise about the normal (a right-handed helix) unless `clockwise` (`isClockwise` false in `.f3d` designs).
- `helix`: `revolutions_and_height`, `revolutions_and_pitch`, `height_and_pitch`, or `spiral` (`revolutions`, `pitch`: flat, growing `pitch` in radius per turn). Height and pitch are measured at the section's centre.
- `angle`: a cone, positive widening as it rises (not for a spiral).
- `section`: `circular`, `square`, `triangular_external` (a corner pointing out) or `triangular_internal`; `section_size` the diameter of the circle, the side of the square or the height of the triangle (its radial extent). `section_position`: `inside`, `on_center` (default) or `outside` the diameter: the section's radial extent touches the diameter from inside, is centred on it, or touches it from outside. The section lies in the plane through the axis and moves by a screw motion (the helix's; the volumes of the `.f3d` variant models), so the volume is the section's area times the path of its centroid.
- `start` and `end` (optional), each `{"transition_angle": a, "flat_angle": b}` as a [helix's](../topics/feature-definitions.md#helix-flat-ends): over the flat part the section turns without rising (the start's on the plane), over the transition the pitch changes linearly between zero at the outer end and the full pitch. Each angle is zero or more; a flat part is less than a full turn (a longer one would lie on itself); a spiral has none (an error). They come in addition to the turns of `helix`, which are those at the full pitch: `revolutions_and_height`'s and `height_and_pitch`'s `height` is the rise of those turns, and the coil rises `pitch * (t1 + t2) / (4 pi)` more (`t1`, `t2` the transitions in radians; flat parts add none). A cone's growth follows the rise (`tan(angle)` per unit of rise), so the flat parts keep their radius; the check of a section that a narrowing cone takes into the axis uses the whole rise. End turns that come closer to the turn beside them than the section's height along the axis are swept in pieces of at most a third of a turn and fused, as a helix's. The Coil panel leaves an end out when both its angles are plain zeros.
- `start_setback` and `end_setback` (optional): how far the coil is cut back from each of its original ends, with their flat parts and transitions, one of `{"angle": a}` (the angle turned), `{"arc_length": l}` (along the way of the section's centre), `{"fraction": f}` (of that way's whole length, 0 to 1) or `{"axial_distance": d}` (along the axis; not for a spiral, which does not rise). The turns between stay where they are, with their pitch and diameter. Each is zero or more; setbacks that leave nothing of the coil are an error.
- `operation` and `participants` as for extrude; mesh bodies are refused as participants ([Mesh bodies in surface operations](../topics/feature-definitions.md#mesh-bodies-in-surface-operations)).

A circular section may be as large as the pitch (within 1e-6 mm): a closed winding, whose turns touch along a line and stay one valid solid. Any other section, and a coil with flat ends, must be smaller than the pitch. Coils whose turns would overlap, or whose section reaches the axis, fail. Faces: `side<i>`, `start`, `end`. The sides that a section's straight edges along the axis sweep (a square's inner and outer sides, a triangle's flat side) are exact cylinders about the axis when the coil does not grow (no angle, not a spiral). Over a turn or more each side of such a coil without flat ends is split every third of a turn into pieces on that one cylinder, `side<i>#k`, as a helix's; a cut or join with the coil merges the pieces it leaves into one face. With flat ends each side is one face over all the turns, or in pieces where the end turns overlap. A flat part without a transition leaves the sides within 1e-6 mm of their cylinders where the turns do not overlap.

`whole_names` (optional): whether each piece also has the name its side had as one face, `side<i>_whole`, numbered only where a later feature cuts the side. A coil added without it gets `false`; an edit without it keeps the coil's. A later one's can be of either kind.

`unsure_names` (optional, set when such a design is opened and the program does not tell): the names that can be of either kind, a list of `feature` (the one that holds them; the coil itself for appearances and other settings outside the features) and `names`. They mean what they find now. Only where a whole face of that name is another one, the feature warns that it is not certain which was picked; [Auto Fix](../topics/auto-fix.md) keeps the one used and takes the feature off the list, and picking another one ends it too. An edit without `unsure_names` keeps the list.
