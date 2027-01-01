# `helix_curve`

`helix_curve` makes a helical 3D curve about an axis, a helical path for a later Sweep or Pipe:

A feature definition of type `helix_curve` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › helix_curve](../topics/feature-definitions.md#helix_curve).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `axis` |  |  |  |  | an origin or construction axis, a straight or circular edge, a sketch line (a circle's or an arc's axis), a cylindrical or conical face (its axis) or a fixed axis (`{"origin": [x, y, z], "direction": [x, y, z]}`). |
| `radius` |  |  |  | no | (optional): the distance from the axis where it starts. |
| `pitch`, `revolutions` |  |  |  |  | the rise per turn and the turns (need not be whole); both greater than zero. |
| `left_handed`, `flip` |  |  |  | no | (optional): turning left-handed about the way it rises; rising against the axis direction. |
| `start_angle` |  |  |  | no | (optional, an angle): where it starts round the axis, right-handed about the way it rises, from the model X axis seen along the axis (Y where the axis lies along X). |
| `growth` |  |  |  | no | (optional, a length): how far it moves out per turn (negative: in), a conical helix; it replaces a cone's own growth. |
| `start_setback`, `end_setback` |  |  |  | no | (optional): how far the curve is cut back from each of its original ends, as a [coil's](../topics/feature-definitions.md#coil): `{"angle": a}`, `{"arc_length": l}`, `{"fraction": f}` or `{"axial_distance": d}`. |

Lengths are in mm and angles in radians; every length, angle, count and factor is a value (a number or an expression). A blank Required means the reference does not say; `type` is always required.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "axis": {
      "body": "F1.b0",
      "face": "F1:side0"
    },
    "pitch": 5,
    "revolutions": 4,
    "type": "helix_curve"
  }
}
```

## In the reference

`helix_curve` makes a helical 3D curve about an axis, a helical path for a later Sweep or Pipe:

```json
{"type": "helix_curve", "axis": {"body": "F1.b0", "face": "F1:side0"},
 "pitch": 5, "revolutions": 4}
```

- `axis`: an origin or construction axis, a straight or circular edge, a sketch line (a circle's or an arc's axis), a cylindrical or conical face (its axis) or a fixed axis (`{"origin": [x, y, z], "direction": [x, y, z]}`). On a cylindrical or conical face the curve starts where the face starts along the way it rises (its boundary's lowest point that way); about another axis it starts at the axis' origin (a construction axis's origin, an edge's start).
- `radius` (optional): the distance from the axis where it starts. Left out, the picked face's: a cylinder's radius, so that the curve lies on the face; a cone's radius where the curve starts, and the curve then widens or narrows with the cone (its growth per turn the pitch times the tangent of the cone's half angle), lying on it too. Without a face it is needed.
- `pitch`, `revolutions`: the rise per turn and the turns (need not be whole); both greater than zero. A height goes in as their ratio, as Helix's does ("Helix").
- `left_handed`, `flip` (optional): turning left-handed about the way it rises; rising against the axis direction.
- `start_angle` (optional, an angle): where it starts round the axis, right-handed about the way it rises, from the model X axis seen along the axis (Y where the axis lies along X).
- `growth` (optional, a length): how far it moves out per turn (negative: in), a conical helix; it replaces a cone's own growth. A curve that would reach the axis before its last turn is refused (`the helix curve narrows to its axis before its last turn`).
- `start_setback`, `end_setback` (optional): how far the curve is cut back from each of its original ends, as a [coil's](../topics/feature-definitions.md#coil): `{"angle": a}`, `{"arc_length": l}`, `{"fraction": f}` or `{"axial_distance": d}`. The part between stays where it is.
- Refused: a face neither cylindrical nor conical without a `radius`, an axis without a face and without a `radius`; setbacks that leave nothing.

It is a [curve feature](../topics/curve-features.md); a rib or a web refuses it, as it lies in no one plane. A helix of surfaces is the Helix feature's (`helix` with `surface`: [Surface helices](../topics/feature-definitions.md#surface-helices)).
