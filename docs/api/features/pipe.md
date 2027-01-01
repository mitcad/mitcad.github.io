# `pipe`

A section swept along a [path](../topics/references-to-geometry.md#paths) (a 3D sketch's curves in the typed path form: [Pipe and Sweep along 3D sketch curves](../topics/feature-definitions.md#3d-sketch-curves-as-paths)).

A feature definition of type `pipe` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › pipe](../topics/feature-definitions.md#pipe).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `section` |  |  |  | no | `circular` (default), `square` or `triangular` (equilateral); `size` is the circle's diameter, the square's side or the triangle's height (the volumes of the `.f3d` variant models). |
| `thickness` |  |  |  |  | makes it hollow, the wall inside the section (`isHollow` and `sectionThickness` in `.f3d` designs); less than the radius of the circle inside the section (half the side, a third of the height). |
| `extent` |  |  |  |  | as for a [sweep](../topics/feature-definitions.md#sweep) from the path's start; `fraction2` only on a closed path (the part before the start). |
| `datum_links` |  |  |  |  | the sketch, 3D sketch or curve feature of another component the path runs along, with the occurrence it was picked at, `{"F12": {"source": "O1"}}`, as a sweep's (Paths on another… |
| `corners` |  |  |  | no | the joints at the path's sharp corners (where its curves meet at an angle), `mitered` (default; left out, also when saved) or `rounded`. |

Lengths are in mm and angles in radians; every length, angle, count and factor is a value (a number or an expression). A blank Required means the reference does not say; `type` is always required.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "extent": {
      "fraction": 0.75,
      "type": "partial"
    },
    "operation": "new_body",
    "path": {
      "chain": true,
      "curves": [
        "c1"
      ],
      "sketch": "F1"
    },
    "section": "circular",
    "size": 8,
    "thickness": 1,
    "type": "pipe"
  }
}
```

## In the reference

```json
{"type": "pipe", "path": {"sketch": "F1", "curves": ["c1"], "chain": true},
 "section": "circular", "size": 8, "thickness": 1,
 "extent": {"type": "partial", "fraction": 0.75}, "operation": "new_body"}
```

A section swept along a [path](../topics/references-to-geometry.md#paths) (a 3D sketch's curves in the typed path form: [Pipe and Sweep along 3D sketch curves](../topics/feature-definitions.md#3d-sketch-curves-as-paths)). `operation` and `participants` as for extrude; mesh bodies are refused as participants ([Mesh bodies in surface operations](../topics/feature-definitions.md#mesh-bodies-in-surface-operations)).

- `section`: `circular` (default), `square` or `triangular` (equilateral); `size` is the circle's diameter, the square's side or the triangle's height (the volumes of the `.f3d` variant models). The section is at right angles to the path at its start; a square's sides follow the path's plane, a triangle's corner points along the plane's normal (along the normal of a straight path) and the path runs through the middle of the triangle's height.
- Round a whole closed path in no plane (a crown, a wavy ring; smooth where its curves meet and where it closes) a square or a triangle keeps its angle to the axis the path winds round (the direction of the loop's vector area): a pair of sides, or the side under the triangle's corner, stays along the level normal axis × tangent, the corner points along the axis made square to the path, and every section is still at right angles to the path. The geometry sweeps it with that axis as a fixed binormal (a pipe shell on the path's own support surface, as a sweep's [fixed binormal](../topics/feature-definitions.md#a-fixed-binormal) is swept), so the section comes back to itself where the path closes and its sides meet the start's there, hollow or not. Only where the path's tangent keeps at least about 11.5 degrees (a sine of 0.2) from that axis all round; otherwise, as along a loop that winds round no axis (a figure of eight), the section follows the corrected Frenet frame as along an open path, which can come back turned about the path where it closes. A circle about the path closes along any frame: where the corrected Frenet frame's sweep is unsound, a circular pipe is swept with the Frenet frame (a path in one piece) or with frames square to that axis (in several), the fit of its surfaces checked. The warning that the path bends tighter than the pipe reaches takes a square's corner circle (half its diagonal) on a path in no plane, whichever way the square turns; round such a crown a 3 mm square whose sides keep inside the crests' bends is built whole and still warned of.
- `thickness`: makes it hollow, the wall inside the section (`isHollow` and `sectionThickness` in `.f3d` designs); less than the radius of the circle inside the section (half the side, a third of the height).
- `extent`: as for a [sweep](../topics/feature-definitions.md#sweep) from the path's start; `fraction2` only on a closed path (the part before the start).
- `datum_links`: the sketch, 3D sketch or curve feature of another component the path runs along, with the occurrence it was picked at, `{"F12": {"source": "O1"}}`, as a sweep's ([Paths on another component](../topics/paths-on-another-component.md)).
- `corners`: the joints at the path's sharp corners (where its curves meet at an angle), `mitered` (default; left out, also when saved) or `rounded`. Mitered, the sides run on until they meet in the corner's bisecting plane; rounded, both legs end square at the corner and the section turned about it (about the line through the corner at right angles to both legs) fills its outside: a circle sweeps a piece of a ball there, a square a piece of a cylinder. Where the kind asked for cannot be built (a slight kink, whose mitre is a sliver), the other kind is tried, then the section turned through the corner. One kind for every corner: a bend of a radius, a bevel or a different joint at one corner is a fillet or a chamfer at that corner of the path's sketch.
- Along a path that runs straight at a point: [Frames along paths that run straight at a point](../topics/feature-definitions.md#frames-along-paths-that-run-straight-at-a-point).
- A pipe's preview adds `sweep_path` as a sweep's ([sweep](../topics/feature-definitions.md#sweep)), the section at the start of an open path, with `corners`: how many sharp corners the path has (left out when none; a closed path's joint of its last curve to its first counts). The Pipe panel shows Corners only for such a path.

Faces: `side<i>` for the section's edges (`side0` for a circle; the square's and the triangle's sides in turn), `inner<i>` inside a hollow pipe, `start` and `end` as for a sweep.

#### Pipe tight bends

A pipe folds through itself where its path bends with a smaller radius than the section reaches from the path (half the circle's diameter; along a path in one plane half the square's side or half the triangle's side, along any other path the radius of the circle round the section), and where a straight piece of the path is too short for the mitres at its ends. A mitered corner that turns by θ cuts the side leaning towards its other leg back by `reach tan(θ/2)`; the piece needs `reach` times the length of the difference of its two corners' leans (each the other leg's direction across the piece, `tan(θ/2)` long): `2 reach tan(θ/2)` between two corners turning the same way (a chamfer), nothing in a jog, and `reach tan(θ/2)` with a corner at one end only. The model works out the smallest radius of each curve (an arc's radius, an ellipse's at its flattest point, a helix's, a spline's sampled inside its knot spans) and the length each straight piece needs, and warns for each such curve with the place and the numbers: `the path bends with radius 3 mm at a curve of Sketch1; the pipe needs at least 5 mm`, `a curve of Sketch1 is 2.828 mm long; the pipe's mitered corners need at least 4.142 mm there`. When the geometry then refuses the pipe, its error ends with these messages and with the size to stay below, `; make Section Size smaller than 6 mm`: the largest `size` that clears every bend and mitered piece, the path's distance from itself and a helix's turns (the near pass and the helix's turns name the same size). A circular pipe along [free edges](../topics/surface-modelling.md#free-edges-as-paths) that reaches past the center of a bend and was not built in pieces is refused the same way, `the pipe could not be built: the path bends with …`, though the geometry gave a solid: it passes through itself. Along other paths it stays, with its warning. Where the geometry builds such a pipe in pieces (below), each becomes a note instead: `the path bends with radius 3 mm at a curve of Sketch1, tighter than the 5 mm the pipe reaches; the pipe was built in pieces there, joined into one solid`, `a curve of Sketch1 is 2.828 mm long, shorter than the 4.142 mm the pipe's mitered corners need; the pipe was built in pieces there, joined into one solid`. Rounded corners have no mitres, so only bends are checked for them; a pipe along part of its path (`extent` partial) is not checked.

#### Pipes that pass through themselves

The geometry builds a pipe (and a [sweep](../topics/feature-definitions.md#a-profile-that-passes-through-itself)) whose section passes through itself in pieces, each a sound solid, and fuses them with the kernel's boolean union, so the material they share counts once, as a tube bent that tightly holds it.

- Where two points of the path, each at least two reaches from its ends, lie closer than the circle inside the section about the path is wide, the faces cross for certain, and neither the pipe in one piece nor the checker is run. The distance is the least one of the path's stretches, so sides that lean a few micrometres into each other are found too. Stretches exactly as far apart as the section is wide only touch: the pipe is built in one piece, as elsewhere. So is, without the checker, a sweep along a helix alone whose profile lies in a plane through the axis, on one side of it, and is lower along the axis than the pitch, or a circle as high as it: its turns are clear of each other or touch along a line.
- The pieces: a straight or smooth piece is swept as a pipe in one piece; an arc the section reaches past the centre of is the section cut along the arc's axis, each side turned about the axis by the arc's angle (the side beyond the axis turns round the other way, behind it); at a corner cut, a mitered joint is the corner's mitre beyond the two pieces' square ends (the section swept mitered along the two directions a little way on, within the wedge between the planes square to them at the corner), a rounded one the section turned about the corner. A curved piece between two mitered corners is cut at both corners where some point of the section runs along it less far than the mitres cut into it, and swept on its own with square ends. A hollow pipe's pieces are hollow, so the wall of one fills the bore of another where they overlap. The pieces' faces keep the pipe's names (`side<i>`, `inner<i>`, the caps at the path's ends; split faces numbered `#k`).
- The solid carries the information `the swept profile passes through itself along the path; it was built in pieces joined into one solid`; the pipe then turns the tight-bend warnings into notes, or shows that information when it has none.
- A tight bend of another curve in a path in one plane (an ellipse, a spline), under a circular section (hollow or not), whose bend is tightest at one point inside the curve and less tight than the section's reach at its ends, is built from its boundary: the points within the section's radius of the path, the tube its rim sweeps up to the crease where that tube meets itself (the points as far from a point of the curve before the tightest point as from one after it, at the rim's reach), each side of the tightest point and of the path's plane its own face, sewn with the tubes along the rest of the path and closed by the end caps; a hollow pipe's bore, whose radius must be below the tightest bend's (else it is not built so), is its own tube inside, the caps rings. No boolean is needed. The surface through the centres of the bend lies inside such a solid: each point is held by the section at the point of the path nearest to it. Only where the path joins smoothly everywhere, nothing else folds and the path does not come back near itself.
- Along a path in no plane under a circular section (a tight bend of a helix between straight legs) the solid is built the same way from the whole tube less the slot round the inside of the bend where the tube meets itself: the slot's edge, the crease, runs through the points as far from two points of the path as the rim reaches, traced to its corners, where the other point comes to the station itself (solved exactly at the path's joints, where the bend jumps), and on from the other point back again; the tube's faces are split at the slot's ends, at the joints, at its corners and where the other point crosses a joint.
- Not built in pieces: a tight bend of other curves (a curve in no plane whose crease has a corner inside it, a curve that bends tightest at more than one point or at its end), and a corner that turns back more than 179°. Along such a curve the centre of the bend moves across the section, so no cut of the section keeps each side from folding; along a helix the line through it stays put only where the frames follow the helix's screw motion, and the surface that line sweeps touches the section's plane at both ends of the piece, an edge as thin as a knife that the kernel's union of the sides does not build reliably. The pipe in one piece stays, with the warnings, where it builds; where it does not, the pipe is refused: at a bend whose center the section reaches in the words of [A profile that reaches the center of a bend](../topics/surface-sweeps-with-sweep-options.md#a-profile-that-reaches-the-center-of-a-bend), else with `the pipe passes through itself along its path and could not be built in pieces there`, its place the point where it folds, or (a corner turning back) with `the pipe's path turns right back at a corner, where no mitered corner can be built`, its place the corner.
- A piece whose corner is built neither mitred nor rounded is not joined with the others (its section is not carried through the corner leaning, which would make the piece too thin): the pipe in one piece is taken then, where it builds. A union of the pieces that holds less than its largest piece or more than all of them is not taken. Where a pipe without such folds fails in one piece, it is built in pieces at its corners the same way.
- With `MITCAD_TRACE_PIPE_FOLDS` set, the geometry prints the time of each stage of a pipe or sweep that may pass through itself on standard error (`pipe folds: <stage>: <ms> ms`).

#### A pipe along a helix whose turns overlap

Along a helix (a fixed helix, a Helix Curve) whose turns lie closer to each other than the circle inside the section is wide (the circle's diameter, the square's side, two thirds of the triangle's height), the pipe's turns would pass through each other (a ribbed sleeve round the axis rather than a pipe along the helix, a hollow one's bore filled by the next turn's wall; the shape a [coil](../topics/feature-definitions.md#coil) refuses for the same reason). The model refuses such a pipe at once, before the geometry: `the helix's turns lie 4.984 mm apart, so a section of 8 mm makes the pipe's turns pass through each other; make Section Size smaller than 4.984 mm or the helix's pitch larger` (four turns of radius 10 rising 5 a turn). How close the turns lie is the least distance between points of the helix half a turn to a turn and a half apart along it (`5 cos α` there, α the helix's angle); its places are those two points, in the middle of the part swept, their coordinates in the `detail` only. A lone helix is checked as far as the pipe runs along it (`extent`), a helix among other curves along the whole path only; a square's or a triangle's corners that may pass between the turns, turned away from them, are not refused.

#### A pipe's near pass

A path piece made from a 3D Equation Curve (the curve, a Move of it or a linked projection of either) that comes closer to itself than the pipe's section is wide (the diameter of the circle inside the section) is refused in words before the geometry kernel is asked: `the path comes within … mm of itself, closer than the pipe's section of … mm is wide, so the pipe would pass through itself there; make Section Size smaller than … mm or keep the parts of the curve further apart` (the two nearest points the places, the detail naming the curve; [the 3D Equation Curve](../topics/feature-definitions.md#an-equation-curve-through-a-move-or-a-projection-and-a-pipes-near-pass)). With a `partial` extent only the part the pipe covers counts: from the section at the path's start `fraction` of the length on and, on a closed path, `fraction2` back across the start, as the geometry kernel cuts it (the kernel's `swept_range`). A pass that lies beyond the part, or that has one side beyond it, is no pipe's and does not refuse it. Within the part the check is the whole path's (the curve between the two sides is the part's own: the part is open unless it runs once round a closed path), only certain passes counting: the part is shortened by the curve's tolerance at each end, as its ends are measured along the spline's polyline.
