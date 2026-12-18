# `wrap_body`

`wrap_body` (Solid › Modify › Wrap Body, app/COMMANDS.md "Wrap Body"): bodies bent round an axis parallel to a neutral face, the neutral face's lengths kept.

A feature definition of type `wrap_body` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Wrap Body](../topics/wrap-body.md).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `bodies` |  |  |  |  | solids and surface bodies of the feature's component, one or more (a mesh body is refused as other surface operations refuse it). |
| `neutral` |  |  |  |  | a plane reference: a planar face, an origin or construction plane or a fixed plane. |
| `axis` | value | mm or rad |  |  | an axis reference: an origin or construction axis, a straight edge, a sketch line, a fixed axis or the axis of a round face, parallel to the neutral face (within 1e-6 rad) and off it (more than 1e-6 mm). |
| `flip` | boolean |  | `false` | no | (default false, left out of the file): the bodies bend the other way, round the axis' mirror image in the neutral plane. |

Lengths are in mm and angles in radians; every length, angle, count and factor is a value (a number or an expression). A blank Required means the reference does not say; `type` is always required.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "axis": {
      "direction": [
        0,
        1,
        0
      ],
      "origin": [
        0,
        0,
        -50
      ]
    },
    "bodies": [
      "F1.b0"
    ],
    "flip": false,
    "neutral": {
      "body": "F1.b0",
      "face": "F1:bottom"
    },
    "type": "wrap_body"
  }
}
```

## In the reference

`wrap_body` (Solid › Modify › Wrap Body, app/COMMANDS.md "Wrap Body"): bodies bent round an axis parallel to a neutral face, the neutral face's lengths kept. Beside [emboss](../topics/feature-definitions.md#emboss), which wraps flat sketch profiles onto a cylinder, it bends whole bodies, whatever built them (lofts, mirrors, combines), so that a flat tile bent round a ring's axis and repeated by Circular Pattern about the same axis closes the ring.

```json
{"type": "wrap_body", "bodies": ["F1.b0"],
 "neutral": {"body": "F1.b0", "face": "F1:bottom"},
 "axis": {"origin": [0, 0, -50], "direction": [0, 1, 0]}, "flip": false}
```

- `bodies`: solids and surface bodies of the feature's component, one or more (a mesh body is refused as other surface operations refuse it).
- `neutral`: a plane reference: a planar face, an origin or construction plane or a fixed plane. Its lengths are kept.
- `axis`: an axis reference: an origin or construction axis, a straight edge, a sketch line, a fixed axis or the axis of a round face, parallel to the neutral face (within 1e-6 rad) and off it (more than 1e-6 mm). Its distance from the neutral plane is the radius R.
- `flip` (default false, left out of the file): the bodies bend the other way, round the axis' mirror image in the neutral plane.

The map: a point at s across the axis in the neutral plane (from the line under the axis, along `along × away`), t along the axis and h from the plane away from the axis goes to the angle s / R about the axis at the radius R + h, t along the axis as before. Lengths on the neutral plane are the flat body's; a column of material along h is stretched by (R + h) / R. A 20 × 10 × 2 mm plate (20 across the axis) wrapped with its bottom as the neutral face at R = 50 mm is a 0.4 rad cylinder segment from radius 50 to 52, 408 mm³, its bottom 200 mm² as before.

The result is checked a valid body. The bodies keep their ids, their faces their names (as a Move's do), so that later features find them through recomputes.

Refusals, each saying which input to change:

- `the axis is not parallel to the neutral face: pick an axis parallel to it`;
- `the axis lies on the neutral face: pick an axis off the face, as far from it as the radius to bend round`;
- `the body reaches the axis: move the axis farther from the neutral face, or pick the neutral face on the axis' side of the body` (R + h <= 0 somewhere in a body; the body's box is painted);
- `the body would wrap past one full turn: move the axis farther from the neutral face` (a body wider across the axis than 2π R).

A remark of the feature (the panel's message while it previews, the status bar after OK) says through what angle the bodies wrap, from the least to the greatest s of them all, and how many copies close a full turn: `the bodies wrap through 60 degrees about the axis: 6 copies close a full turn`, or, when that is not a whole number, `the bodies wrap through 22.92 degrees about the axis: a full turn takes 15.708 copies; 16 copies close it with the axis 50.9296 mm from the neutral face` (N copies of the width w close a turn at R = N w / 2π). No Angle input: the axis sets the radius (an Angle input is a later step).
