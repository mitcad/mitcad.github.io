# `reorient_design`

Reorient Design: turns the whole design about an origin axis, or so that an origin plane's frame becomes XY's.

A command of [Commands › reorient_design](../topics/commands.md#reorient_design). Run as `{"cmd": "reorient_design", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `axis` | one of `x`, `y`, `z` | ° |  | no | The axis, with degrees |
| `degrees` | one of `90`, `180`, `270`, `-90` |  |  | no | Counter-clockwise looking against the axis (-90 is 270) |
| `plane` | one of `xz`, `yz`, `xy` |  |  | no | Instead of an axis: the origin plane whose frame becomes XY's |

- axis with degrees, or plane alone.

## Example

```json
{
  "axis": "x",
  "cmd": "reorient_design",
  "degrees": 90
}
```

```json
{
  "cmd": "reorient_design",
  "plane": "xz"
}
```

## Result

turn, matrix, features, moves, occurrences, views, analyses, lights.

## Refusals and errors

- `xy` and other turns of nothing are refused.
- A Move's or a Move Component's x, y and z go with their axes; a value of an axis the turn reverses is negated (its own dimension parameter; one that other values or features use refuses the command).
- A base feature that joins, cuts or intersects is refused; one without bodies, which only removes the bodies it replaces, gets no Move.
- The command computes the turned design and refuses it, naming them, when a feature that built would fail (a Move it adds too), or a body (its bounding box and centre of mass) or an occurrence would not be where the turn takes it; the document is then as it was.
- Rules of the model axes that a definition cannot carry (a cylinder's axis pointing along its largest component, a joint frame's default x axis) can make a design refuse a turn so.
- The refusal says where:

## In the reference

Reorient Design turns the whole design by 90, 180 or 270 degrees about the origin's X, Y or Z axis, for a design started on the wrong origin plane. One undo step, `Reorient Design`:

```json
{"cmd": "reorient_design", "axis": "x", "degrees": 90}
{"cmd": "reorient_design", "plane": "xz"}
→ {"turn": "90 degrees about X", "matrix": [[1, 0, 0], [0, 0, -1], [0, 1, 0]],
   "features": ["Sketch1", "Plane1", "Sketch3"], "moves": ["Move1"],
   "occurrences": [], "views": 1, "analyses": 0, "lights": 0}
```

- `axis` (`x`, `y`, `z`) with `degrees` (90, 180, 270; -90 is 270), counter-clockwise looking against the axis; or `plane` (`xz`, `yz`): the turn that takes that origin plane's frame onto XY's (XZ: 90 about X, YZ: 270 about Y). `xy` and other turns of nothing are refused.
- The result: `turn` (in words), `matrix` (the rotation's rows), the `features` whose definitions it rewrote, the `moves` it added, `occurrences` whose placements it turned, and the counts of turned named `views` (with the Render workspace's shots), section `analyses` and `lights`.

#### What Reorient Design rewrites

The turn is a rewrite of the definitions, not a move. Every component that is not linked from another file turns in its own coordinates, so that its origin planes are where the turned design wants them:

- References to the origin's planes and axes become their turned counterparts: the origin datum the turn takes them onto, frame and sense included (XZ turned 90 about X is XY), else the fixed plane or axis there (XY turned 90 about X faces -Y: `{"origin": [0, 0, 0], "normal": [0, -1, 0], "x_axis": [1, 0, 0]}`; the Z axis runs along -Y). Fixed planes, axes, points and paths turn, and so do the positions and directions definitions keep (a hole's points, a split's direction, picks of surface features, a Move's and a Move Face's matrix, construction geometry given by coordinates, joint frame overrides, an Isoparametric Curve's At Point point).
- A Move's or a Move Component's x, y and z go with their axes; a value of an axis the turn reverses is negated (its own dimension parameter; one that other values or features use refuses the command). A free move by values keeps its values and gets turned `axes` and pivot ([Free move by values and its pivot](../topics/feature-definitions.md#free-move-by-values-and-its-pivot)).
- An Emboss's Along Axis and Around count along its face's axis made to point towards +Z of the component (else +Y, else +X): where the turn takes that direction to the other sense (a rod along +Z turned to lie along -Y counts along +Y), both are negated as a Move's values are.
- A sketch on an origin plane goes onto the origin plane the turn takes its plane onto, with its own frame (`frame`) set so that its geometry turns with the design, not mirrored. A sketch on a face or a construction plane keeps its plane; where the plane's frame follows the model axes (a face's x axis is the model's X projected) its own frame is set from the turned design's evaluation so that it stays turned with the design. A sketch that only solves in its turned frame (a projected line that a constraint keeps vertical lies horizontal while its plane's frame is not yet corrected) gives no frame to correct by; its frame is then read from the turned design up to it with its constraints and dimensions left out.
- A 3D sketch turns as a planar sketch does: on an origin plane it goes onto the plane the turn takes that one onto, with the own `frame` that turns its points (they keep their places in the sketch, `at`, and turn in the design, `position`); on another plane its own frame is corrected from the turned design. Its mirrors' and patterns' references (`{"reference": …}`) are rewritten as the body features' are (an origin plane or axis becomes the one the turn takes it onto, `"x"` turned 90 degrees about Z is `"y"`, or the fixed plane or axis there with its sense; the sketch's own frame axes, `{"frame": …}`, turn with it), so each copy stays with its original.
- An imported body (a base feature) gets a Move right after it that turns its bodies about the origin, named by their own ids (a body kept after Find Repeated Parts took copies out keeps its number, `F1.b2` in the second place). A base feature that joins, cuts or intersects is refused; one without bodies, which only removes the bodies it replaces, gets no Move. A body the kernel's checker finds invalid (an imported shell that is not connected) turns as it is.
- The pieces of split faces (`F2:side(c1[c4,c2])#1`) and the edges numbered between the same two faces (`E{…}#1`) are numbered by the kernel in a geometric order, which the turn changes: references to them (also inside other names, `F5:fillet(E{…#1…})`) are renamed after the turned design's numbers, each piece to the one where the turn takes it (its box; an edge's middle), feature by feature.
- A body's own grain direction and direction down onto the print bed turn with the body, so that they run along the same edges of it ([Directions of a moved body](../topics/directions-of-a-moved-body.md)).
- Occurrences' placements turn in both coordinates they join (`R · T · R⁻¹`; an occurrence of a linked component `R · T`), so a component placed at the identity stays there; joints, constraints and links between components follow from them.
- Named views, section analyses' planes and the lights placed in the design (not those that follow the camera) turn; what split features remember of their pieces turns with them. Image references' planes turn as section analyses' do, and comments' free points (`at`, in their components' coordinates) and last known places turn with the design; comments on faces, edges and bodies follow their targets by name. Other topics' entries say how the turn treats their own objects.
- Faces, edges and bodies keep their names; nothing else is renamed.

#### Reorient Design's check and refusals

The command computes the turned design and refuses it, naming them, when a feature that built would fail (a Move it adds too), or a body (its bounding box and centre of mass) or an occurrence would not be where the turn takes it; the document is then as it was. Rules of the model axes that a definition cannot carry (a cylinder's axis pointing along its largest component, a joint frame's default x axis) can make a design refuse a turn so. The refusal says where:

- a feature with its component and error: `Reorient Design cannot turn the design: Fillet3 (in Part) would fail: …`, an added Move after the base feature it turns: `Move1 (after Base1, in leg) would fail: …`;
- a body with its component, the first feature after which it is not its old self turned (a Move added after a base feature counts with it) and how far: `Reorient Design cannot turn the design exactly: Body17 of leg (made by Base1) departs from the turn after Extrude2: its centre is 412.000 mm and its box up to 500.000 mm from where the turn takes it`.

The application previews it on a command checkpoint (`begin_command`, `restore_command` for each choice, `discard_command` on OK) and logs the bodies' boxes afterwards (Reorient Design in the app).

## Also described in

- [3D sketch commands › Mirrors and patterns in a 3D sketch](../topics/3d-sketch-commands.md#mirrors-and-patterns-in-a-3d-sketch)
- [Directions of a moved body](../topics/directions-of-a-moved-body.md)
