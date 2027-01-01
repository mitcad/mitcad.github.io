# `helix`

The profiles turn about the axis (a line reference, as a revolve's) while they move along its direction (against it with `flip`): `revolutions` turns (need not be whole) rising `pitch` each,…

A feature definition of type `helix` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › helix](../topics/feature-definitions.md#helix).

## Fields

The section below describes its fields.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "axis": "z",
    "flip": false,
    "left_handed": false,
    "operation": "new_body",
    "pitch": 5,
    "profiles": [
      {
        "region": "r{c1}",
        "sketch": "F1"
      }
    ],
    "revolutions": 4,
    "type": "helix"
  }
}
```

## In the reference

```json
{"type": "helix", "profiles": [{"sketch": "F1", "region": "r{c1}"}],
 "axis": "z", "pitch": 5, "revolutions": 4, "left_handed": false, "flip": false,
 "operation": "new_body"}
```

The profiles turn about the axis (a line reference, as a revolve's) while they move along its direction (against it with `flip`): `revolutions` turns (need not be whole) rising `pitch` each, right-handed about the direction of travel unless `left_handed`. Every section of the result in a plane through the axis is the profile turned there (a screw motion; a [coil's](../topics/feature-definitions.md#coil) sections are instead fixed shapes at right angles to its helix). A height is given as a ratio: `"<height> / <pitch>"` for `revolutions` or `"<height> / <revolutions>"` for `pitch` (as the FreeCAD import and the application write it). `operation` and `participants` as for extrude; mesh bodies are refused as participants ([Mesh bodies in surface operations](../topics/feature-definitions.md#mesh-bodies-in-surface-operations)). A profile longer along the axis than the pitch overlaps its next turn: the tool is the union of the turns. With `surface`: [Surface helices](../topics/feature-definitions.md#surface-helices). A helix as a curve for a later Sweep or Pipe is the `helix_curve` feature ([Curve tools: Helix Curve](../topics/feature-definitions.md#helix_curve)).

Faces: `side(<segment>)`, `start(<region>)` at the profile and `end(<region>)`.

#### Helix growth and its construction

`growth` (a length, optional) widens the helix: the profiles move that far out from the axis per turn (negative: in); a cone's angle is the growth `pitch * tan(angle)`. `construction` says how a growth is built:

- `"mitcad"` (the default for commands): the screw motion, the profiles also moved out along the direction from the axis towards their centre (across their plane's normal when the centre is on the axis) in proportion to the turn. Every section in a plane through the axis is the profile turned there and moved out, the same for every profile position, growth sign and direction, so the volume of a profile in a plane through the axis is its area times `2 pi revolutions` times its centre's mean distance from the axis. A narrowing that would take the profiles to the axis fails.
- `"freecad"` (what the FreeCAD import writes): the construction that the conical and growing helices in those files have, so that they import exactly. The profiles follow the Frenet frame of a spiral of the same pitch and growth a hundred times as far from the axis. The spiral is raised along the axis by ten thousand times the profiles' height above the axis' origin when the growth is not positive (otherwise by that much of the origin's height); the profiles stay nearly in planes through the axis, and a narrowing helix whose profiles sit at the axis' origin runs the other way.
- `"freecad_0_21"` (what the FreeCAD import writes for files FreeCAD 0.21 saved): the construction of the same helices in those files. The profiles move along that far spiral built in one piece per turn and raised along the axis by ten thousand times the profiles' height above the axis' origin (in every case), with their frame turned towards the same spiral lowered along the axis (an auxiliary spine taken at the same fraction of its length) instead of the Frenet frame. It differs from `"freecad"` most for a reversed narrowing helix and a left-handed growing one.

A growing helix always stores its construction. A command without one gives MitCad's, or keeps the construction of the helix it edits; a growing helix without one in a design file reads as `"freecad"`. Without a growth both are the screw motion and the field is left out unless given.

#### Helix flat ends

`start` and `end` (optional), each `{"transition_angle": a, "flat_angle": b}`, make flat ends as a [coil's](../topics/feature-definitions.md#coil): over the transition the pitch changes linearly between zero at the outer end and `pitch`, and over the flat part the profiles turn without rising. They come in addition to the `revolutions`, which are the turns at the full pitch: the start's flat part comes first, then its transition, the turns, the end's transition and its flat part. With ends a growth follows the rise (the profiles move out by `growth` for every `pitch` they rise, so a cone's growth stays `pitch * tan(angle)` and the flat parts keep their distance from the axis), and the helix is built by MitCad's construction (`freecad` or `freecad_0_21` with ends is an error: `a helix with flat ends is built by MitCad's construction`). Without a growth the sides that straight edges along the axis sweep are exact cylinders, as a [coil's](../topics/feature-definitions.md#coil), so that a ring of the same radii can be joined to an end.

#### Helix pieces and their seams

`piece_shift` (turns, optional, at least 0 and less than a third) shifts the seams of the pieces the helix is swept in (a third of a turn each): the shape is the same, but a boolean that failed or left part of the helix uncut where those seams meet the seams of the bodies' faces about the axis can work with them moved. The `.ipt` import tries a coil as decoded once more with `"piece_shift": 1/6` when it does not give the file's state. Without it, a join, cut or intersection that fails, or whose result the geometry kernel's checker finds invalid, is tried once more with the seams shifted by a sixth of a turn, and the feature then has a warning that says so; a helix whose boolean works is built once.

#### Threads as one B-rep

A helix of one profile (of corners, no closed curve) touching one of the bodies' cylinders about the axis (a thread), whose turns do not overlap and whose seams are not shifted, is built as a B-rep whose faces each run all the turns, as the bodies stored in files keep threads: each edge of the profile sweeps one face (a B-spline surface whose rows of poles are the helices of the edge's poles, an exact cylinder for a straight side along the axis), the profile at both ends closing it. A thread running out past the end face of a body so stays a few whole faces, which a later union with that body's surroundings takes.

A side of such a profile on a cylinder as long as the pitch (at most one, more than one turn) makes the turns meet in one edge there, as the bodies stored in files have them: no strip of the cylinder is left between the turns, and a rolling ball rounds that crest. The solid holds a core beyond that side (out to a tenth of the pitch, at most a fifth of the room to the bodies' next cylinder beyond it; twice that at the side's middle), so that its turns join along faces instead of touching along an edge; along the bodies' faces on that cylinder the core lies where the boolean changes nothing. Beyond those faces the core is cut away over the whole helix, and the turns meet in an edge there too (a thread running out past a blind bore's bottom into the material). For the booleans the faces are split every third of a turn into pieces that share their surface, and the face merge after the boolean makes each face whole again. When the core cannot be cut away, the helix fails.

Other helices with a side on a cylinder (more profiles, closed curves, overlapping turns, shifted seams, more than one side as long as the pitch) are swept in pieces, a side as long as the pitch moved 0.1 µm off its cylinder along the bodies' faces there (the shifted seams' retry), and their straight sides along the axis made exact cylinders.

#### Surface helices

A `helix` with `surface` set makes surface bodies, as a surface revolution does ([Surface modelling](../topics/surface-modelling.md)): the profiles' walls without their caps, and `curves` (sketch curves of one sketch, open chains or closed loops, `{"sketch", "curves", "chain"}`) moved by the helix's screw motion, each a new surface body:

```json
{"type": "helix", "curves": {"sketch": "F4", "curves": ["c1"]}, "surface": true,
 "axis": "z", "pitch": 5, "revolutions": 4, "operation": "new_body"}
```

A line from the axis gives a helicoid. Its faces are `F5:side(c1)` (a pipe shell of each chain along a helix with the axis as its fixed binormal, within 1e-6 mm). A surface helix is always a new body, built by MitCad's construction (`"construction": "freecad"` or `"freecad_0_21"` or a `piece_shift` is refused: `a surface helix is built by MitCad's construction`). A solid helix takes no `curves`.

A surface helix takes what a solid one takes besides: a height as a ratio (`"revolutions": "20 mm / 5 mm"` or `"pitch": "20 mm / 4"`), a `growth` (a conical helicoid: the curves move out by the growth per turn along the direction from the axis towards their middle) and flat ends (`start`, `end`: the curves turn without rising over the flat parts, so a line's helicoid ends in planar pieces).

```json
{"type": "helix", "curves": {"sketch": "F4", "curves": ["c1"]}, "surface": true,
 "axis": "z", "pitch": 5, "revolutions": 4, "growth": "1 mm",
 "start": {"transition_angle": "90 deg", "flat_angle": "90 deg"},
 "operation": "new_body"}
```

A narrowing that would take the curves to the axis fails, as a solid helix's does; a curve that starts on the axis has no room to narrow.

A surface helix of many turns follows the motion to its end, as a solid one does ([Sweeps, pipes and helices of many turns](../topics/form-an-edge-or-loop-slid.md#sweeps-pipes-and-helices-of-many-turns)).
