# `helix_curve`

**Helix Curve.** `helix_curve` makes a helical 3D curve about an axis:

A feature definition of type `helix_curve` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Curve tools: Helix Curve, Intersection Curve of faces and bodies, Surface Helix](../topics/curve-tools-helix-curve-intersection-curve-of-faces-and-bodies-surface-helix.md).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `axis` |  |  |  |  | an origin or construction axis, a straight or circular edge, a sketch line (a circle's or an arc's axis), a cylindrical or conical face (its axis) or a fixed axis. |
| `radius` |  |  |  | no | (optional): the distance from the axis where it starts. |
| `pitch`, `revolutions` |  |  |  |  | the rise per turn and the turns (need not be whole); both greater than zero. |
| `left_handed`, `flip` |  |  |  | no | (optional): turning left-handed about the way it rises; rising against the axis direction. |
| `start_angle` |  |  |  | no | (optional, an angle): where it starts round the axis, right-handed about the way it rises, from the model X axis seen along the axis (Y where the axis lies along X). |
| `growth` |  |  |  | no | (optional, a length): how far it moves out per turn (negative: in), a conical helix; it replaces a cone's own growth. |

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

**Helix Curve.** `helix_curve` makes a helical 3D curve about an axis:

```json
{"type": "helix_curve", "axis": {"body": "F1.b0", "face": "F1:side0"},
 "pitch": 5, "revolutions": 4}
```

- `axis`: an origin or construction axis, a straight or circular edge, a sketch line (a circle's or an arc's axis), a cylindrical or conical face (its axis) or a fixed axis. On a cylindrical or conical face the curve starts where the face starts along the way it rises (its boundary's lowest point that way); about another axis it starts at the axis' origin (a construction axis's origin, an edge's start).
- `radius` (optional): the distance from the axis where it starts. Left out, the picked face's: a cylinder's radius, so that the curve lies on the face; a cone's radius where the curve starts, and the curve then widens or narrows with the cone (its growth per turn the pitch times the tangent of the cone's half angle), lying on it too. Without a face it is needed.
- `pitch`, `revolutions`: the rise per turn and the turns (need not be whole); both greater than zero. A height goes in as their ratio, as Helix's does ("Helix").
- `left_handed`, `flip` (optional): turning left-handed about the way it rises; rising against the axis direction.
- `start_angle` (optional, an angle): where it starts round the axis, right-handed about the way it rises, from the model X axis seen along the axis (Y where the axis lies along X).
- `growth` (optional, a length): how far it moves out per turn (negative: in), a conical helix; it replaces a cone's own growth. A curve that would reach the axis before its last turn is refused (`the helix curve narrows to its axis before its last turn`).

Everything the curve of an [Intersection Curve](../topics/intersection-curve.md) does, the helix curve does: it is a path as `{"feature": "F5"}` (Sweep, Pipe, Loft's rails and centre line, Pattern on Path, construction along a path), Project and Intersect take it, the `feature_curves` query lists it and the view draws it in the Construction folder with a light bulb, and the preview's report carries its `curve`. A rib or a web refuses it, as it lies in no one plane. Refusals: a face neither cylindrical nor conical without a `radius`, an axis without a face and without a `radius`.

**Intersection Curve of faces and bodies.** `first` and `second` of an `intersection_curve` may each be faces, surface bodies or solid bodies instead of sketch curves, `{"geometry": [...]}`, a list of `{"body", "face"}` and `{"body"}` references:

```json
{"type": "intersection_curve", "first": {"geometry": [{"body": "F5.b0"}]},
 "second": {"geometry": [{"body": "F6.b0", "face": "F6:side0"}]}}
```

A whole body picked takes all its faces. Both sides are sketch curves or both faces and bodies (`one input is sketch curves and the other faces or bodies`); faces and bodies that do not meet are refused (`the faces or bodies do not meet`), as is a result that branches or comes in stretches apart. Rib and Web grow from such a curve when it lies in one plane, without a sketch normal to orient the plane by.

**Surface Helix.** A `helix` with `surface` set makes surface bodies, as a surface revolution does ([surface sweeps](../topics/surface-modelling.md)): the profiles' walls without their caps, and `curves` (sketch curves of one sketch, open chains or closed loops, `{"sketch", "curves", "chain"}`) moved by the helix's screw motion, each a new surface body:

```json
{"type": "helix", "curves": {"sketch": "F4", "curves": ["c1"]}, "surface": true,
 "axis": "z", "pitch": 5, "revolutions": 4, "operation": "new_body"}
```

A line from the axis gives a helicoid. Its faces are `F5:side(c1)` (a pipe shell of each chain along a helix with the axis as its fixed binormal, within 1e-6 mm). A surface helix is always a new body, built by MitCad's construction (`"construction": "freecad"` or `"freecad_0_21"` or a `piece_shift` is refused: `a surface helix is built by MitCad's construction`). A solid helix takes no `curves`.

A surface helix takes what a solid one takes besides: a height as a ratio (`"revolutions": "20 mm / 5 mm"` or `"pitch": "20 mm / 4"`), a `growth` (a conical helicoid: the curves move out by the growth per turn along the direction from the axis towards their middle) and flat ends (`start`, `end`, as above: the curves turn without rising over the flat parts, so a line's helicoid ends in planar pieces).

```json
{"type": "helix", "curves": {"sketch": "F4", "curves": ["c1"]}, "surface": true,
 "axis": "z", "pitch": 5, "revolutions": 4, "growth": "1 mm",
 "start": {"transition_angle": "90 deg", "flat_angle": "90 deg"},
 "operation": "new_body"}
```

A narrowing that would take the curves to the axis fails, as a solid helix's does; a curve that starts on the axis has no room to narrow.
