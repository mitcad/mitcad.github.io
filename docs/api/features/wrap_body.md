# `wrap_body`

Bodies bent round an axis parallel to a neutral face, the neutral face's lengths kept (Solid › Modify › Wrap Body, app/COMMANDS.md "Wrap Body").

A feature definition of type `wrap_body` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › wrap_body](../topics/feature-definitions.md#wrap_body).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `bodies` |  |  |  |  | solids and surface bodies of the feature's component, one or more (a mesh body is refused as other surface operations refuse it; an empty body: `the body is empty: there is nothing to wrap`). |
| `neutral` |  |  |  |  | a plane reference: a planar face, an origin or construction plane or a fixed plane. |
| `axis` | value | mm or rad |  |  | an axis reference: an origin or construction axis, a straight edge, a sketch line, a fixed axis or the axis of a round face, parallel to the neutral face (within 1e-6 rad) and off it (more than 1e-6 mm). |
| `flip` | boolean |  | `false` | no | (default false, left out of the file): the bodies bend the other way, round the axis' mirror image in the neutral plane. |
| `angle` | value | rad |  | no | (optional, left out of the file when not set; the panel's Bend By = Angle): the angle the bodies wrap through, a value (an expression such as `"360 deg"`, radians as a number), above 0 and at most… |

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

```json
{"type": "wrap_body", "bodies": ["F1.b0"],
 "neutral": {"body": "F1.b0", "face": "F1:bottom"},
 "axis": {"origin": [0, 0, -50], "direction": [0, 1, 0]}, "flip": false}
```

Bodies bent round an axis parallel to a neutral face, the neutral face's lengths kept (Solid › Modify › Wrap Body, app/COMMANDS.md "Wrap Body"). Beside [emboss](../topics/feature-definitions.md#emboss), which wraps flat sketch profiles onto a cylinder, it bends whole bodies, whatever built them (lofts, mirrors, combines), so that a flat tile bent round a ring's axis and repeated by Circular Pattern about the same axis closes the ring.

- `bodies`: solids and surface bodies of the feature's component, one or more (a mesh body is refused as other surface operations refuse it; an empty body: `the body is empty: there is nothing to wrap`).
- `neutral`: a plane reference: a planar face, an origin or construction plane or a fixed plane. Its lengths are kept.
- `axis`: an axis reference: an origin or construction axis, a straight edge, a sketch line, a fixed axis or the axis of a round face, parallel to the neutral face (within 1e-6 rad) and off it (more than 1e-6 mm). Its distance from the neutral plane is the radius R, unless `angle` is given.
- `flip` (default false, left out of the file): the bodies bend the other way, round the axis' mirror image in the neutral plane.
- `angle` (optional, left out of the file when not set; the panel's Bend By = Angle): the angle the bodies wrap through, a value (an expression such as `"360 deg"`, radians as a number), above 0 and at most 360 degrees (a hair over, within 1e-9, is taken as 360). R is then the bodies' combined extent across the axis (from the least to the greatest s of them all, as the remark measures it) divided by the angle; the axis gives only the direction and the side: the line under it on the neutral plane stays where it is (s = 0 there) and the centre of the bend is R from the plane, on the axis' side (the other with `flip`). Without `angle` the axis' distance from the plane is R, as before.

The map: a point at s across the axis in the neutral plane (from the line under the axis, along `along × away`), t along the axis and h from the plane away from the axis goes to the angle s / R about the axis at the radius R + h, t along the axis unchanged. Lengths on the neutral plane are the flat body's; a column of material along h is stretched by (R + h) / R. A 20 × 10 × 2 mm plate (20 across the axis) wrapped with its bottom as the neutral face at R = 50 mm is a 0.4 rad cylinder segment from radius 50 to 52, 408 mm³, its bottom 200 mm² as in the flat plate.

The result is checked a valid body. The bodies keep their ids, their faces their names (as a Move's do), so that later features find them through recomputes.

Refusals, each saying which input to change:

- `the axis is not parallel to the neutral face: pick an axis parallel to it`;
- `the axis lies on the neutral face: pick an axis off the face, as far from it as the radius to bend round`;
- `the body reaches the axis: move the axis farther from the neutral face, or pick the neutral face on the axis' side of the body` (R + h <= 0 somewhere in a body; the body's box is painted);
- `the body would wrap past one full turn: move the axis farther from the neutral face` (a body wider across the axis than 2π R).

With `angle` the second refusal reads `the axis lies on the neutral face: pick an axis off the face, on the side the bodies are to bend towards`, the third `the body reaches the axis at the radius this angle gives: bend through a smaller angle, or pick the neutral face on the axis' side of the body`, and two more come first: `the angle to bend through must be above 0 degrees and at most 360 degrees`, and `the bodies have no width across the axis: there is nothing to bend through the angle`.

A full turn: a body whose width across the axis is 2π R (within 1e-9 of it: 360 degrees of one body, or the axis at exactly that distance) goes once round. The model tells the kernel so; the kernel takes R from its own measure of the body's width (within 1e-6 of the model's, else it refuses: `the body does not go once round the axis at this radius`), so that the two ends meet exactly, and makes a solid one closed ring: the body is cut across in two halves at the middle of its width (at 3/8, 5/8, 1/4 or 3/4 where a plane at the middle does not divide it), each half wrapped, and the halves joined where they meet, at the cut and at the body's two ends, with the join's merge of faces on one surface. The ring is one valid solid without its two end faces and without faces lying on each other; the faces the ends and the cut parted are one face again with their names (the bottom of a strip one whole cylinder). A surface body that goes once round meets edge to edge, as before. Several bodies through 360 degrees each wrap through their share: the first one's start and the last one's end meet without a gap.

A remark of the feature (the panel's message while it previews, the status bar after OK) says through what angle the bodies wrap, from the least to the greatest s of them all, and how many copies close a full turn: `the bodies wrap through 60 degrees about the axis: 6 copies close a full turn`, or, when that is not a whole number, `the bodies wrap through 22.92 degrees about the axis: a full turn takes 15.708 copies; 16 copies close it with the axis 50.9296 mm from the neutral face` (N copies of the width w close a turn at R = N w / 2π). With `angle` it says the radius used instead: `the bodies wrap through 360 degrees about the axis at a radius of 31.831 mm` (a 200 mm row).

The kernel keeps a body's last wrap with the body: OK after a preview of the same wrap takes the previewed body and does not bend it again.
