# `sheet_flange`

Flange: a bend and a wall on a straight free edge (a boundary) of a flat panel of a sheet body.

A feature definition of type `sheet_flange` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › sheet_flange](../topics/feature-definitions.md#sheet_flange).

## Fields

The section below describes its fields.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "angle": 1.5707963267948966,
    "body": "F3.b0",
    "boundary": {
      "curve": {
        "segment": "c2[c1,c3]",
        "sketch": "F2",
        "type": "sketch"
      },
      "panel": {
        "feature": "F3",
        "slot": 0
      }
    },
    "length": {
      "mode": "tangent",
      "value": 15
    },
    "offsets": {
      "end": 4,
      "start": 3
    },
    "position": "inside",
    "relief": {
      "depth": 3,
      "type": "rectangular",
      "width": 2
    },
    "type": "sheet_flange"
  }
}
```

## In the reference

Flange: a bend and a wall on a straight free edge (a boundary) of a flat panel of a sheet body. The flange's `boundary` names the edge; one flange may also take further edges (`boundaries`) and gets a wall on each.

```json
{"type":"sheet_flange","body":"F3.b0",
 "boundary":{"panel":{"feature":"F3","slot":0},
             "curve":{"type":"sketch","sketch":"F2","segment":"c2[c1,c3]"}},
 "angle":1.5707963267948966,"length":{"mode":"tangent","value":15},
 "position":"inside","offsets":{"start":3,"end":4},
 "relief":{"type":"rectangular","width":2,"depth":3}}
```

Flange requires a straight free material boundary (the form of a boundary reference: [Sheet-metal bodies](../topics/sheet-metal-bodies.md)). Thickness and K always come from the referenced rules.

**Length.** Length modes are `tangent`, `inner` and `outer`. The straight length is respectively the entered length, length minus `r*tan(abs(angle)/2)`, or length minus `(r+t)*tan(abs(angle)/2)`; it must not be negative, and a straight length of 0 makes a flange of its bend alone, with no wall (a rolled hem).

**Position.** Positions `inside`, `outside` and the default `bend_line` place the stationary tangent at minus the outer setback, minus the inner setback, or minus half the allowance. Position `edge` (the imports' flanges whose bend starts at the edge) places the stationary tangent on the selected boundary, so the panel keeps all its material.

**The bend's outer extent.** Two more references (used by the `.f3d` flanges) use the bend's outer extent `X = (r+t)*sin(min(abs(angle), pi/2))`, how far its outer surface reaches past the stationary tangent: position `side_tangent` places the stationary tangent at minus `X`, so the outer surface touches the side plane through the selected boundary (normal to the panel) and does not pass it, and length mode `outer_tangent` measures from the plane touching the outer surface normal to the wall, a straight length of the entered length minus `X`. At 90 degrees they equal `inside` and `outer`.

**Angle.** The signed angle is nonzero and less than a full turn either way (a flange may bend past 180 degrees; Bend and Fold stay at most 180 degrees). A flange of 180 degrees or more is a hem, whose inner and outer virtual sharps do not exist, so `inner`, `outer`, `inside` and `outside` refuse it. Its developed length is the bend allowance `abs(angle) (r + K t)` for any angle. Positive bends move towards the material front-to-back normal; signs do not change the rule's reference side. Optional `radius` overrides the inside-radius rule.

**Offsets and width.** Omitted offsets are zero. Start/end are nonnegative distances along the canonical axial direction `e`, chosen with `e cross outward = material normal`. They leave positive axial width. Instead of offsets a flange may take `"width": {"type": "middle", "before": b, "after": a}`: it covers `b` from the boundary's midpoint towards the start of `e` and `a` towards its end. Such a width may pass an end of the boundary: the bend covers the boundary only, and the wall continues past it beside the bend, cut back at its root by the relief depth so that the bend's side stays free (the [sheet_reference](../topics/queries.md#sheet_reference) answer for a straight boundary gives its `axial` start and end, where these are measured from). An optional `"root"` in the width sets that cut-back instead; `0` starts the overhangs at the bend's moving tangent line, beside the bend's side (the `.ipt` flanges' overhangs); it must not be negative.

**Trim through a neighbouring bend.** Where the flange's trim of its panel reaches the seam between that panel and a bend (a flange on an edge next to an earlier flange, or on the side edge of a flange's wall), the trim goes on through that bend, developed, so the bend ends where the panel ends: a rectangular relief of the trim's depth at the corner.

**Oblique sides.** Where a side of the panel meets the selected boundary at another angle than 90 degrees, an end of the whole boundary (no offset, no overhang) follows that side on to the stationary tangent line: the trim takes the panel's material beside the bend's end (where the side meets the boundary at more than 90 degrees, followed while it runs straight inward, also past a short side before it), so the side runs on to the line at its own angle, and the bend and its wall span the panel's material along that line, wider or narrower than the boundary by how far the side leans over the setback. An end with an offset keeps its relief and its place. With `keep_width` the wall keeps the boundary's width where a side leans outward ([a wall that keeps the edge's width](../topics/insert-sheet-parts.md#flange-a-wall-that-keeps-the-edges-width)).

**Reliefs.** Endpoints inside material get bend reliefs, the flange's `relief` in place of the rules' `bend_relief` (the bend reliefs: [Sheet-metal bodies](../topics/sheet-metal-bodies.md); a whole edge's ends: [run and reliefs](../topics/feature-definitions.md#flange-a-straight-run-and-the-reliefs-at-the-edges-ends)). The flange cuts the rules' corner relief at its corners with other bends ([sheet_corner_relief](../topics/feature-definitions.md#sheet_corner_relief), "Corner Relief: the rules' relief at flange corners").

**Allowance.** `allowance`: any of the [allowance methods](../topics/sheet-process-profiles.md#allowance-methods), in place of the rules' for this flange's bend, its parameter slots under `allowance.`; a `crease_table` without rows picks the rules' rows in its own `direction` (and `flute`) ([A fold's own allowance](../topics/sheet-process-profiles.md#a-folds-own-allowance)); with `kerf_bend` a living hinge ([Kerf bends](../topics/sheet-process-profiles.md#kerf-bends-living-hinges)).

On a body of a Contour Flange made with New Component, a Flange (or a Hem) is added in that component ([sheet_contour](../topics/feature-definitions.md#sheet_contour)). A Glue Flap is a Flange with a tapered profile ([add_glue_flap](../topics/commands.md#add_glue_flap)).

The optional fields are left out of a saved definition when not used (`run`, `relieve_ends` and `keep_width` when false).

| Field | Meaning |
|---|---|
| `body`, `boundary` | The sheet body and the straight free edge the flange is on. |
| `angle` | The signed bend angle, nonzero, less than a full turn either way. |
| `length` | `{"mode", "value"}`: `tangent`, `inner`, `outer`, `outer_tangent`; `to` for a picked end. |
| `position` | `bend_line` (the default), `inside`, `outside`, `side_tangent`, `edge`. A Fold's `bend_end` is refused. |
| `radius` | The inside radius in place of the rules'. |
| `offsets`, `width` | `{"start", "end"}`, or `{"type": "middle", "before", "after", "root"?}` / `{"type": "between", …}`. |
| `relief` | The bend relief in place of the rules' `bend_relief`. |
| `hem` | A hem form ([hem forms](../topics/feature-definitions.md#flange-hem-forms)). |
| `allowance` | The bend's own allowance in place of the rules'. |
| `boundaries` | Further straight edges after `boundary`: one wall on each, all with the flange's `angle`, `length`, `position`, `radius` and `relief` ([several edges](../topics/feature-definitions.md#flange-several-edges)). |
| `corner_gap` | The gap at the corners of a flange on several edges, or between its wall and an existing flange's wall it meets; a length, an expression allowed; left out: the sheet's thickness. |
| `miter` | How two walls meet at a corner: `bisect` (the default), `earlier_runs_past`, `later_runs_past`. |
| `corner_miters` | `[{"edges": [0, 1], "miter": …, "shape"?: …}]`: one corner's miter (and shape) in place of `miter` (and `corner_shape`). |
| `corner_shape` | `miter` (the default), `trim_to_bend`, `weld_gap`, `diagonal`, `trim_walls_to_bend` ([corner shapes](../topics/feature-definitions.md#flange-corner-shapes)). |
| `corner` | `open` or `half_open`: the joint a wall closing against another wall of the sheet makes; left out, the wall's end is free ([closing wall](../topics/feature-definitions.md#flange-the-joint-of-a-closing-wall)). |
| `profile` | A sketch before the flange whose closed region on the bend line is the wall's outline ([profile sketch](../topics/feature-definitions.md#flange-profile-sketch)). |
| `run` | `true`: the edge is the straight run of the boundary ([run and reliefs](../topics/feature-definitions.md#flange-a-straight-run-and-the-reliefs-at-the-edges-ends)). |
| `relieve_ends` | `true`: the bend relief at each end where the panel goes on along the bend line. |
| `keep_width` | `true`: beside a side of the panel that leans outward the wall keeps the edge's own width ([a wall that keeps the edge's width](../topics/insert-sheet-parts.md#flange-a-wall-that-keeps-the-edges-width)). |
| `length.to`, `angle_from`, `width` `between` | Sizes from picked geometry ([picked sizes](../topics/feature-definitions.md#flange-sizes-from-picked-geometry)). |
| `length.to_point`, `width.from_point`, `width.to_point` | `true`: the joint origin picked beside it is read as a point, not as its plane ([picked sizes](../topics/feature-definitions.md#flange-sizes-from-picked-geometry)). |
| `boundary.at` | A point on the picked stretch of an edge in several pieces ([an edge in pieces](../topics/feature-definitions.md#flange-an-edge-in-several-pieces)). |

#### Flange: hem forms

An optional `"hem"` makes the flange a hem whose bends follow from its sizes: `{"form":"teardrop","gap":g}`, `{"form":"rope","gap":g}` or `{"form":"double","gap":g,"setback":s}` (parameter slots `hem.gap`, `hem.setback`), and `flat`, `open` and `rolled` (below). The flange's `length` is then the hem's length `L`, measured from the plane touching the first bend's outer surface normal to the panel (the length mode must be `outer_tangent`), its `radius` (or the rule's) the inside radius `r` of every bend, and its `angle` gives only the side it folds to (its sign); `t` is the thickness, `a = r + t`.

- `teardrop`: one bend of `pi + alpha` and a straight wall coming back towards the panel: the inner corner of the wall's end lies `g` above the panel and its outer corner at `L`, i.e. `s sin(alpha) = r (1 + cos(alpha)) - g` and `s cos(alpha) = L - a (1 + sin(alpha))` for the wall `s`. The radius must be more than half the gap and `L > 2 a`.
- `rope`: a bend of `pi + alpha` with `cos(alpha) = (g + t) / (2 r + t)`, at once a bend of `alpha` the other way, then a wall `g` above the panel, parallel to it, of `L - a - (2 r + t) sin(alpha)` (not negative). The radius must be more than half the gap.
- `double`: the wall folded back over itself: 90 degrees, a wall of `g + t`, 90 degrees, a wall of `L - 2 a` over the panel, 180 degrees and a wall of `L - a - t - s` back under it, ending `s` short of the first wall.

The forms of the Hem command fold in one bend and set its radius themselves (the flange's `radius` is not used):

- `flat`: `{"form":"flat"}` or `{"form":"flat","gap":g}`, one bend of 180 degrees whose inside radius is half the gap and a wall of `L - g/2 - t` back over the panel. The gap is the smallest the model builds, 0.1 times the thickness unless typed.
- `open`: `{"form":"open","gap":g}`, the same with its gap.
- `rolled`: `{"form":"rolled","angle":a,"radius":r}` (`radius` optional: else the flange's, else the rule's), one bend of `a`, more than 180 degrees and less than a full turn, and no wall; the flange's length and its mode are not used. Parameter slots `hem.angle` (an angle) and `hem.radius`.

The imports write these forms, so that an edit shows the hem; their bends and walls are those of the plain flanges the forms stand for: a flat or open hem the flange of 180 degrees whose inside radius is half its gap, its length from the outer tangent; a rolled hem the flange of its angle with a length of 0 from the tangent line (one of 180 degrees or less stays that flange).

Refused in words, the wall of the hem's edge painted on hover (the refusal's place): a gap of 0, a length short of the bend's outer radius (`an open hem's length must be at least its bend's outer radius, 3.0000 mm`), a rolled angle of 180 degrees or less or a full turn (`a rolled hem's angle must be more than 180 degrees and less than a full turn`), a radius of 0, an edge that is not straight (`A hem goes only on a straight edge of the sheet.`); likewise the teardrop's and rope's radius not more than half the gap and the lengths of the forms above.

```json
{"type":"sheet_flange","body":"F3.b0",
 "boundary":{"panel":{"feature":"F3","slot":0},
             "curve":{"type":"sketch","sketch":"F2","segment":"c2[c1,c3]"}},
 "angle":3.141592653589793,"length":{"mode":"outer_tangent","value":0},
 "position":"side_tangent","hem":{"form":"rolled","angle":"270 deg","radius":3}}
```

Each bend is a bend of the flange (`bend` slots 0, 1, ...; strip curves `40 + 100 k`), each wall a panel of it (`panel` slot `k`; its root curve `53 + 100 k`, its far end `51 + 100 k`); a bend followed at once by the next (the rope's) or by no wall joins it directly. Offsets apply; a width past the boundary needs a flange of one bend and a wall.

```json
{"type":"sheet_flange","body":"F3.b0",
 "boundary":{"panel":{"feature":"F3","slot":0},
             "curve":{"type":"sketch","sketch":"F2","segment":"c2[c1,c3]"}},
 "angle":3.141592653589793,"length":{"mode":"outer_tangent","value":25},
 "position":"side_tangent","hem":{"form":"teardrop","gap":2}}
```

#### Flange: walls that meet other walls

A flange (or another folded feature) whose walls meet walls of the same sheet that no bend joins them to is built only where they touch along a line or at a point: a full open corner, the closing wall's end on the corner line of the other wall at the exact inside dimension, is accepted as it is, neither fused nor its faces merged. No clearance is added. Refused:

- walls that touch over a face (a half open corner): `sheet walls SheetFlange1 and SheetFlange3 touch over a face, which a sheet body cannot hold: leave a seam gap between them`;
- walls that pass into each other (more than 1e-6 mm deep): `sheet walls SheetFlange1 and SheetFlange3 pass through each other`.

A wall is named by its feature, a further wall of it `SheetFlange3 (wall 2)`, a bend `SheetFlange1 (bend)`. The kernel's check compares the regions from the latest back, so the pair it names includes the newest wall that meets another. See the sheet-metal contract.

Each wall is compared with its holes. A tab that goes through a slot in another wall of the same sheet (a bracket whose end walls' tabs go through slots in a lip) passes when the slot is there as the flange is built, so a tab that clears the slot's sides is no wall passing through another. A slot cut by a later feature does not count: the flange is refused before it, whatever comes after. So:

- the slot in an earlier wall: cut it (an Extrude cut, Sheet Cut, Hole) before the flange whose tab goes through it;
- the slot in the new flange's own wall (the tab is an earlier wall's): draw the slot as a hole in the flange's profile sketch ([profile sketch](../topics/feature-definitions.md#flange-profile-sketch): holes in it stay holes; Edit Profile in the Flange panel).

A flange on one edge whose walls pass into or touch other walls adds what to change: `. Flip the flange, or make it shorter or narrower (its Length or Width), so that its wall clears the sheet's other walls.` Where its wall passes through a wall of another feature, the refusal names that wall (the one of the pair that is no wall or bend of the flange itself) and both routes:

`sheet walls SheetFlange2 (wall 2) and SheetFlange3 pass through each other. Flip the flange, or make it shorter or narrower (its Length or Width), so that its wall clears the sheet's other walls. Where a tab goes through a slot, cut the slot in SheetFlange2 (wall 2) before this flange, or draw the slot as a hole in this flange's profile (Edit Profile).`

Walls that touch over a face and a pair of the flange's own walls get the first advice only; flanges on several edges or with a Corner Gap have the advice of their corners ([several edges](../topics/feature-definitions.md#flange-several-edges)).

#### Flange: the joint of a closing wall

A `sheet_flange` whose wall closes against another wall of the same sheet (the last side of a box section) takes `corner`, the joint the two walls make: `"open"` or `"half_open"` (left out: the wall's end is free; the list is open for further joints). With a corner the flange's `length` is the inside dimension of the closed section, measured by `"mode": "inner"` (other modes, and a `hem` with it, are refused), and the joint sets the wall's end from the sheet's thickness `t`:

- `open`: the wall ends on the other wall's inner surface, the two walls meeting only along the corner line (a full open corner, whose outer V is welded); the body holds them as they are.
- `half_open`: the wall reaches `t / 2` further, over half of the other wall's end. Walls that touch over a face do not make one sound body, so the other wall is cut back by a seam of 0.00001 mm (10 nm, `HALF_OPEN_SEAM`) where the wall lies over it (its new end the flange's generated curves 60 to 63); that seam is the only clearance. It is the smallest seam that is a gap at all, ten times the 1e-6 mm modelling tolerance: the check of walls that meet accepts walls 0.0000005 mm apart and refuses them at 0.0000001 mm, and gaps from 0.000001 mm to 0.01 mm all gave a valid body, a cut through the corner and a hole. The other wall is the flat wall normal to the flange's wall whose material lies under the wall's last `t / 2` and whose end lies on its surface; none, or more than one, refuses the flange.

```json
{"type":"sheet_flange","body":"F3.b0",
 "boundary":{"panel":{"feature":"F5","slot":0},"curve":{"type":"generated","feature":"F5","slot":51}},
 "angle":1.5707963267948966,"length":{"mode":"inner","value":10},"position":"outside",
 "corner":"half_open"}
```

On a 1 mm sheet with Outside flanges of Inner Length 10 on both long edges of a 10 mm wide base, this third flange closes the 10 x 10 section: its wall reaches 0.5 mm over the first wall's end, and the first wall ends 0.00001 mm under it; the inside stays 10 x 10. The Flat Pattern keeps the two walls at the strip's two ends.

#### Flange: profile sketch

A `sheet_flange` may take `profile`, a sketch before it whose closed region on the bend line is the wall's outline instead of the rectangle of `length`, `offsets` and `width`. The sketch is read in the wall's own sketch frame: its origin on the wall's root line (the bend's moving tangent line) at the middle of the selected boundary, `x` along that line (against the boundary's canonical axial direction `e`) and `y` along the wall away from the bend, on the wall's front surface. Its `x` axis is the bend line:

- the wall is the one region of the sketch with a straight side on the bend line and its material above it (holes in it stay holes; regions away from the line are not used). That side, drawn by one line or by several in a row, is the bend's span: it lies within the boundary (from `-L/2` to `L/2` for a boundary `L` long), and the flange's `offsets` are where it leaves the boundary free, with the reliefs a flange with offsets gets;
- the rest of the outline may slant, taper, curve (lines, arcs, circles, ellipses and splines) or pass the boundary's ends beside the bend (an overhang, as a width from the middle makes one; it starts at the bend's moving tangent line);
- the outline's curves name the wall's edges (`{"type":"sketch", "sketch":"F5","segment":…}`), its side on the bend line is the flange's generated curve 53, as the rectangular wall's root.

The flange keeps one bend: a `profile` takes no `offsets`, `width`, `hem`, `corner` or `run` (refused in words), and its `length` is not used. A region across the bend line, none or more than one with a side on it, a side on the line in more than one place, or one past the boundary's ends is refused in words without ids, as `The flange's profile crosses the bend line; the wall's outline must stay on the wall's side of it.` Editing the sketch updates the flange, Unfold and the Flat Pattern; the profile's 2D outline is used wherever the sketch lies.

The profile sketch's plane follows the wall: it is a construction plane of the type `flange_wall` (made by [sheet_flange_profile](../topics/commands.md#sheet_flange_profile)), which is the wall's sketch frame above, worked out again at every recompute from the sheet before the plane and the boundary, angle, radius and position of the flange whose `profile` is a sketch on it (the first such flange in the timeline). After the sheet's edge moves (a base sketch's dimension changed) or the flange's angle, radius or position changes, the sketch lies on the wall when it is opened and shown; its curves stay where they are in the wall's frame. Until a flange names the sketch (while a new flange's profile is drawn) the plane is the frame stored with it. A design whose profile sketch lies on a fixed construction plane of its own (one no other feature refers to; designs of older versions) gets the `flange_wall` plane when it is opened, with the same frame, so nothing moves in the wall's frame. A flange whose sketch the user put on another plane, so that it does not lie on its wall, warns `The flange's profile sketch no longer lies on its wall; Edit Profile in the Flange panel puts it back there.`

#### Flange: a straight run and the reliefs at the edge's ends

`"run": true` on a `sheet_flange` of one edge makes its edge the straight run of its `boundary`: the boundary and the boundaries before and after it in its loop that continue it in a line and are joined to no other domain (a face over collinear sketch lines has a wall per line). The flange is then one bend and one wall along the whole run, its offsets and width measured along the run (a width from the run's middle), the face cut back along all of it, as on a body whose edge there is one (the `.f3d` import's flange on such an edge). A run that is the boundary alone is the plain flange. It is refused with `boundaries`, a corner gap or miters, a `profile`, and at position `edge` (the bend needs a setback line to cut back to).

`"relieve_ends": true` gives a flange over its whole boundary (no `offsets`, `width` or `profile`) the bend relief at each end where the panel goes on along the bend line (the outline turns away from the material there, a concave corner, or goes on straight past the end): that end is an offset end of the relief's width, the relief cut there as at any offset end, so the bend never meets unbent material. A Tear (`slit`) sets the end in by its width too and slits the material at the flange's end; the material between the slit and the corner stays flat (a Tear of no width: by its clearance). Ends at convex corners stay whole. The `.f3d` import sets it on its edge flanges (their bend relief). An end beside a neighbour's Tear slit is no concave corner (the outline turns into the slit), and `relieve_ends` takes no relief beside an end outside the span: where the panel's material lies beside the bend's end and a relief there would reach the seam of a bend with the panel (the neighbour behind its slit), the end is set in as a concave corner's is, by the relief's width (a Tear's width too, the slit then at the flange's end and the material up to the neighbour's slit flat), the relief inside the span. Where the reliefs at both ends leave no flange, it is refused in words. An end with no bend beside it is not set in.

`edit_feature` takes the definition as given: an edit that leaves out `run` or `relieve_ends` removes it. The Flange and Hem panels, which do not show them, send them back as they were loaded, `run` only where it is not refused.

A plain `sheet_flange` on a whole edge (no offsets, width or profile; not At Edge, not `relieve_ends`) cuts the bend relief (`relief`, else the rules' `bend_relief`) beside an end of the edge, outside the flange's span, as at an end set off from the edge's end, where the panel's material lies beside the bend's end: the outline goes on past the end before it reaches the setback line, as a corner round tangent to the edge does (looked for halfway to the setback line, half the relief's width past the end). Not where the trim already follows a straight side past the end (a side at more than 90 degrees), at a concave corner (`relieve_ends` relieves it inside the span) or at a square or acute corner.

Beside a bend of the same panel the relief stays out of that bend's seam, so the neighbour's bend stays whole (a Flange on the stretch of an edge beside a flange with a Tear relief, such as a Contour Flange on the middle of the same edge, ends 0.00001 mm from the neighbour's bend, with only the Tear's slit between them):

- a relief beside a whole end that would reach into the seam of a bend with the same panel is cut inside the flange's span, as a concave corner's relief is: the new bend ends the relief's width before the end. Where the reliefs at both ends leave no flange, the Flange is refused: `the bend reliefs at the ends of a … mm boundary leave no flange`;
- a relief at an end set off from the edge's end that reaches into such a seam (an offset closer to the neighbour's bend than the relief is wide) is refused: `the flange's bend relief at its end reaches into the bend beside its edge: a larger offset at that end, or a narrower relief, leaves the bend beside it whole`;
- a trim that itself crosses a bend's seam goes on through that bend.

With a Round or Rectangular relief on the neighbour, its notch lies beside the end and no relief is cut there.

A `sheet_flange` cuts its panel back to the setback line and cuts the bend reliefs with it, in one planar trim (`cut_back`). Where a side of that cut goes on along the panel's outline in a line, the panel keeps one edge, and so one side face, over both (the bend relief of `relieve_ends` at a concave corner, whose side lies on the line of the corner's other side):

- only pairs of the trim's own making are joined: one edge the trim's tools made alone (its lineage has tool sources only) beside one that holds the panel's outline (a domain source), straight, end to end, in the same direction on one line. Outline edges that were separate before the trim (collinear sketch lines) stay separate; so do edges joined to another domain, the new boundary the bend is joined to (the feature's generated curve 13) and the flange's own boundary;
- the joined edge keeps the outline edge's piece and direction of parameters; its lineage record carries both edges' aliases and sources, so a reference to either side (the notch side's sketch curve, the relief's generated curve) resolves to it;
- a cut across existing bends (`developed_cut`) does not join sides.

#### Flange: several edges

A `sheet_flange` may take `boundaries`, further straight boundaries after `boundary`: one wall on each edge, all with the flange's `angle`, `length`, `position`, `radius` and `relief`. Edge `k` (0 is `boundary`) has the flange's bend slot `k` and wall panel slot `k`, its curves numbered from `100 k` as a single flange's (the bend's strip `40` to `43`, the wall's sides `50`, `52`, far end `51`, root on the bend `53`).

Edges are connected at their ends: at a common corner of a face, across the side of a bend between two faces (one end on each of its tangent lines, at the same place along it), also on faces turned differently, or across a corner gap the sheet records. Connected edges make a chain or a closed loop. Edges need not all be connected: each chain, loop or lone edge gets walls of its own in the one feature, a lone edge's ends free as a single whole-edge flange's, so the flange builds as the same flanges added one at a time (each edge whole, without offsets) would (four flanges on the two ends of two flaps added as one feature build the body the four added one at a time build); only the walls of one feature do not see each other as existing flanges. Refused, with the walls of the edges there and the corner as places:

- more than two edges at one corner: `More than two of the flange's edges meet at one corner; at a corner two walls meet, so leave out the edges that would make a third.`;
- edges that leave a corner the same way: `Two of the flange's edges meet running the same way from their corner; a corner joins edges that leave it in different directions.`;
- walls of two groups that run into each other: refused by the construction, naming them, with the advice to change the angle, length or position or to put those edges in flanges of their own.

**Edges in one line.** Two of the edges that lie next to each other on one face, the second starting where the first ends and running on in its line (a straight side split in two: by collinear sketch lines, or by a [Face joined in the panel's plane](../topics/feature-definitions.md#face-joined-in-a-panels-plane) whose side continues the panel's), make no corner. They are one edge of the flange, a straight run: one bend and one wall along all of it, as on a face whose side there is one edge (`run`, [a straight run](../topics/feature-definitions.md#flange-a-straight-run-and-the-reliefs-at-the-edges-ends)), with no miter, no corner gap and no gap recorded between them; the Flat Pattern shows one wall. The run takes the bend and wall slot (and curves) of its edge first in the list; the slots of its other edges stay unused. The run's ends meet the other edges as one edge's do, so a corner at the run's end is mitred as any corner. [sheet_flange_corners](../topics/queries.md#sheet_flange_corners) names a run by its first index, and a `corner_miters` entry is read by run (one naming two edges of a run is left out, as there is no corner). Edges in one line on two faces (a seam between them) still meet at a corner, mitred as walls in one plane are.

The same holds for a [Contour Flange](../topics/feature-definitions.md#sheet_contour_flange) on several edges.

**Corner gaps the sheet records.** The sheet's state records each corner gap ([sheet_state](../topics/queries.md#sheet_state), `gaps`): Convert to Sheet Metal one at each rip, a flange on several edges one at each corner between its walls. Two edge ends on the two panels of a recorded gap face each other across it when both lie at the same place along its line, neither further from it than the gap and twice the thickness: they are one corner, its point (for a refusal's places and the [sheet_flange_corners](../topics/queries.md#sheet_flange_corners) query) where the two edges' lines come closest. So the rim edges of a converted tray, or of a tray whose walls are a flange on several edges, take one flange whose walls meet mitred at the corners. A gap is never guessed from the ends' distance: ends of panels with no recorded gap between them meet only as above. At a corner across a recorded gap the walls are mitred exactly as at a touching corner: Miter, `corner_miters`, `corner_gap`, a negative `angle` (Flip) and every Position work the same, and each new wall and bend stays on its side of the corner's bisecting plane, clear of the gap's other panel.

**Miters.** Where two edges meet, their walls are mitred. Sheet walls are cut normal to their surfaces, as a laser cuts them, so a miter is a straight cut of each wall where a plane meets the surface of it that reaches further:

- `"miter": "bisect"` (the default): the plane bisecting the corner, the one through the walls' root lines (where the two lines in the middle of the walls' thickness come closest) normal to the difference of the two edges' directions away from the corner. Each flange stays on its side, `corner_gap / 2` off it: its wall is cut there, and its bend ends square where all its material clears the plane. Two walls at an angle then meet at most along a line with a gap of 0 (an open corner); two walls in one plane (flanges on the sides of two faces that a bend joins, both turned to the inside of that bend) meet exactly on the bisecting line and need a gap above 0.
- `"earlier_runs_past"` / `"later_runs_past"`: the wall of the edge earlier (later) in the list runs on to the other wall's outer surface and the other wall ends `corner_gap` short of the passing wall's inner surface; both bends end at the bisecting plane as above. Not for walls in one plane, and the gap must be above 0 (walls that touch over a face make no sound body).
- `corner_miters`, `[{"edges": [0, 1], "miter": "later_runs_past"}]`, sets one corner's miter in place of `miter`.

Where a corner shortens a bend, the face beside it is cut back to the bend's tangent line up to the edge's end (generated curves `70` to `73` at the edge's start and `80` to `83` at its end, plus `100 k`), across a bend there as a flange's trim goes on through it; the wall runs on past its bend's end (its root there free: curves `55` before, `56` after the bend) to the miter, also beyond the edge's end where the corner lets it (a hopper's walls leaning outward), the miter's edge the curve `58` at the edge's start and `59` at its end.

**An existing flange across a bend.** A free end of the flange that meets an existing flange of the sheet across a bend ends `corner_gap` short of that flange's wall, which is never cut; a single-edge flange with `corner_gap` does the same. The end lies at an end of a bend's tangent line (on either side of the bend), and across the bend lies either a wall of another flange (the end lies where that flange's bend starts, or on the far side of a bend from a flange's wall): that wall runs past, and this flange's wall and bend keep `corner_gap` short of its surface; or a panel with another flange on the edge that meets this end across the bend (its bend ends across from the end, at most that flange's setback away, where its trim cut the bend across back): this flange keeps `corner_gap` short of that flange's wall, and where the two walls lie in one plane (or touch face to face) short of the plane square to that flange's edge through the farthest its wall and bend reach towards this end; walls in one plane need a gap above 0, else the flange is refused in words. A lip against a flat wall across the edge's end is built the same way ([lip](../topics/feature-definitions.md#flange-a-lip-against-a-wall-across-the-edges-end)).

A flange on several edges, or with a `corner_gap`, covers each edge whole with a plain wall: `profile`, `corner`, `offsets` and `width` are refused, as are Position `edge` and a length that leaves no wall. Of the hems it takes `flat` and `open`, also at Position `edge` ([hems that meet](../topics/insert-sheet-parts.md#flange-hems-that-meet-at-a-corner)). Every edit of the edges, the faces they lie on, the length, angle, radius or position recomputes the miters; Unfold and the Flat Pattern develop the walls with their gaps. Walls that still meet are refused naming the flanges: `sheet walls SheetFlange3 and SheetFlange3 (wall 2) pass through each other. Make the Corner Gap larger, or change the flange's angle, length or position so that its walls clear each other at the corners.`

The refusals at a corner (walls that still meet, a gap that leaves no room for a wall or a bend, a miter the corner cannot take, a corner's miter on edges that do not meet) say what is wrong in words; their `places` ("What a message says") are where it is, in the flange's body as it was before the flange: the side faces its edges were picked by (`F3:sheet_side0(F2:sheet_curve(c1[c4,c2]))`), the front face of an existing flange's wall or bend it meets (`F5:sheet_front(0)`), and the corner's point. The application paints them while the pointer is over the message.

```json
{"type":"sheet_flange","body":"F3.b0",
 "boundary":{"panel":{"feature":"F3","slot":0},"curve":{"type":"sketch","sketch":"F2","segment":"c1[c4,c2]"}},
 "boundaries":[{"panel":{"feature":"F3","slot":0},"curve":{"type":"sketch","sketch":"F2","segment":"c2[c1,c3]"}},
               {"panel":{"feature":"F3","slot":0},"curve":{"type":"sketch","sketch":"F2","segment":"c3[c2,c4]"}}],
 "angle":1.5707963267948966,"length":{"mode":"tangent","value":10},"position":"inside",
 "corner_gap":1}
```

On a 1 mm sheet (inside radius 1, K 0.44) of 40 x 30, these Inside flanges of 10 mm on three edges meet at two corners: each wall ends on the 45-degree line through the corner, its inner corner `1/sqrt(2)` mm short of it, and each bend ends where its tangent line on the face meets that line, shifted the same.

#### Flange: corner shapes

`corner_shape` shapes the corners of a flange on several edges (`boundaries`); `corner_miters[].shape` sets it for one corner.

- `miter` (the default): the walls mitred as `miter` says ([several edges](../topics/feature-definitions.md#flange-several-edges)).
- `trim_to_bend` (*Trim to Bend*): the corner is opened as the rules' corner relief opens it (each bend runs on to the other bend's tangent line), and no relief is cut there, whatever the rules' corner relief is: the zone where the two bends would cross stays open, the flat pattern's corner cut square to both bends' tangent lines. The walls are mitred as `miter` says. Only at a touching corner of two edges of one panel whose bends leave it on either side of the corner; elsewhere refused: `Trim to Bend needs a corner of two edges of one flat face whose bends leave the face on either side of the corner; choose another shape for that corner.`
- `weld_gap` (*Weld Gap*): each wall, and its bend, ends the corner gap short of the other wall's inner surface; the outer corner stays open. Refused in words: walls in one plane (`Walls of the flange that lie in one plane leave no corner to weld; …`), walls side by side (`These two walls of the flange run side by side at their corner, so they leave no gap to weld; …`), a corner gap of 0 (`A Weld Gap corner needs a Corner Gap above 0; at 0 the walls would touch along a line.`).
- `diagonal` (*Diagonal*):
  - each wall ends square to its edge (a cut normal to the wall, across it along the edge) where all of it, on both surfaces and over its whole length, clears the corner's bisecting plane half the `corner_gap` off it; at a square corner of two walls at 90 degrees its inner corner lies `corner_gap / sqrt 2` short of the other wall's inner surface, so the two walls' inner corners are the gap apart;
  - each bend ends on the straight line, in its developed strip, from where its tangent line on the panel ends (where it meets the other bend's tangent line, at the face's corner; or the end of the edge across a recorded gap) to the end of its wall on the moving tangent line. In the folded body that end is a ruled surface normal to the sheet; in the Flat Pattern the corner is a V-shaped notch with straight sides;
  - the panel beside the bend is cut back to the tangent line up to the edge's end, as at a mitred corner; the miter is not used, and the rules' corner relief at flange corners is not cut there;
  - walls in one plane (lips on the top edges of a tray's walls, whose edges face each other across the gap the walls keep): each wall is cut on the corner's bisecting plane half the `corner_gap` off it instead of ending square, and its bend ends on the moving tangent line where the wall's root does. Across a recorded corner gap (the edges on two panels) each bend also ends, at each angle, no further than where its whole cross-section (both surfaces) keeps half the gap off the bisecting plane: of the straight developed line (from where the tangent line ends to where the wall's root ends) and that limit, the one nearer the bend's middle. A lip turned outward has its bend's outer surface towards the corner, so the limit governs all along (on a reported tray the end runs from the wall's top edge's end, `47.3586`, the walls' square end, to the root's, `52.3586`, as `52.5 - 5 cos(angle) - 0.1414`, where the straight line would put the two lips' bends into each other). A lip turned inward keeps the straight line. In the strip's chart the end is a cubic B-spline through the limit's points at 16 even stations and at its kinks (where it crosses the line, where the cross-section's point nearest the plane passes to the other surface), within micrometres of it; the bend's end in the folded body is a ruled surface normal to the sheet. Refused: a Corner Gap of 0 (`A Diagonal corner needs a Corner Gap above 0; at 0 the walls would touch along a line.`), a later step of a section (`A Diagonal corner is for a flange with one bend on each edge; choose another shape for that corner.`), and the refusals of a flange on several edges.
- `trim_walls_to_bend` (*Trim Walls to Bend*): the walls are not mitred: each wall, and its bend, keeps to the panel's side of the plane through the other bend's tangent line on the panel, square to the panel. At a square corner each wall and its bend end square at the other bend's tangent line, so neither wall reaches into the corner and the zone where the two bends would cross, with the square beyond it up to the edges' ends, stays open. The panel beside each bend is cut back to its tangent line up to the edge's end, as at a mitred corner, so the panel's corner goes with the open zone (in the Flat Pattern a square notch at each corner). The miter and the `corner_gap` are not used; the rules' corner relief at flange corners is not cut there (a [Corner Relief](../topics/feature-definitions.md#sheet_corner_relief) feature on the two bends still is). Refused: a corner that is not two edges of one flat face whose bends leave it on either side of the corner (`Trim Walls to Bend needs a corner of two edges of one flat face whose bends leave the face on either side of the corner; choose another shape for that corner.`), a later step of a section (`A Trim Walls to Bend corner is for a flange with one bend on each edge; choose another shape for that corner.`), and the refusals of a flange on several edges.

The imports write these shapes. The `.ipt` import makes a flange on several edges whose corner settings are its own (a relief shape the style's settings have, a gap of its own) one flange with Diagonal corners and that gap. The `.f3d` import of a flange on several edges whose edges meet end to end: with the miter option, the rule's round corner relief is the flange's `trim_to_bend` and a [sheet_corner_relief](../topics/feature-definitions.md#sheet_corner_relief) of the two bends (the rules' `round`, a disc of four thicknesses about the bends' centre lines' crossing, developed through the face, both bends and both walls), the rule's tear its `diagonal` with the default Corner Gap; without the miter option and with the rule's trim to bend, one flange with `trim_walls_to_bend` corners. Each was checked against the file's stored body after the flange. The `.ipt` import reads the edges of a corner round's or chamfer's edge set by their names together: where several names of a set each fit the same edges, as many as there are such names, those names name those edges (the two corners of a notch cut into a panel's end, whose two pieces of that end keep one name).

#### Flange: a lip against a wall across the edge's end

A `sheet_flange` on the far edge of an existing flange's wall (its curve `g51`, the top of a tray's wall) makes a lip: a positive `angle` folds it towards the wall's back, in over the tray where the wall was folded up from the face, and a negative one (Flip) out. An end of a flange's edge where no existing flange meets it across a bend, but where another flat wall of the sheet stands across the edge's line (a lip folded in on a wall that runs the whole edge meets the tray's end walls), is checked against that wall: carried along the edge towards the end, the flange's cross-section (its bend and wall, both surfaces and the middle) comes to the wall's near surface inside the wall's outline (not on it) before it has gone past the end, or already lies past that surface by no more than the bend's radius, two thicknesses and the gap. The flange then ends `corner_gap` (the sheet's thickness unless it has its own) short of that surface, as an end that meets an existing flange across a bend does: its bend ends where it clears the plane, its wall is cut on it, the wall it stands on is cut back to the lip's tangent line beside the lip's end, and the other wall is never cut. Walls the flange stays clear of, by however little, are left as they are, so a lip on a mitred wall whose top ends short of the corner is built plain.

A plain flange on one edge (no `profile`, `hem`, `offsets`, `width`, `run`, `relieve_ends` or half open `corner`; not At Edge) that meets such a wall is built the way a flange with a `corner_gap` is; `corner: open` is kept, as its Inner Length is all it changes. Any other flange is not checked against such walls. A lip that still passes into a wall (one long enough to cross the tray) is refused naming the new flange's wall and the wall it hits, and what to change ([walls that meet](../topics/feature-definitions.md#flange-walls-that-meet-other-walls)).

#### Flange: sizes from picked geometry

A flange's sizes may come from picked geometry. The picks are references read as the flange is evaluated, in the frame of its (first) edge as the input sheet has it; the flange is then built as one with those sizes typed, so a pick that moves (a construction plane's offset edited, a face moved) moves the wall on the next recompute. The picks are the flange's dependencies. A flange with a `hem`, a `corner` joint or a `profile` takes none: `A flange with a profile sketch, a hem or a corner joint takes its sizes from them, not from picked geometry; type its length, angle and width instead.`

- `length.to`: a vertex or point (the wall ends in the plane through it square to the wall), a straight edge square to the wall's direction (an edge along the flange's edge), or a plane or planar face (the wall ends where it reaches it). The end of the wall's outer surface lies on the pick, of its inner surface for `length.mode` `inner`; `length.value` is not used, the length the mode measures follows from the end. Refused in words: an edge that slants along the wall (`The edge the flange's length runs to slants along the wall; …`), a plane the wall runs parallel to (`The wall runs parallel to the plane its length runs to and never reaches it; …`), a pick at or behind the bend (`The geometry the flange's length runs to lies at the bend or behind it; …`).
- `angle_from`: a plane or planar face along the flange's edge. With `e` the edge's canonical direction, `m` outward and `n` the panel's front, the plane's normal `v` (a face's outward normal) takes `n`'s part: the wall's direction at angle 0 is `v × e` (the wall parallel to the plane), and the angle turns it towards `v`; the panel's own front face gives the angle from the panel. The flange's angle from the panel is `atan2((v × e)·n, (v × e)·m) + angle`, in (−180°, 180°]. Refused: a plane across the edge (`The face or plane the flange's angle is measured from does not run along the flange's edge …`), an angle that lays the wall flat in the panel's plane (`At this angle from the picked face or plane the wall would lie flat in the panel's …`).
- `width: {"type": "between", "from": <ref>, "to": <ref>, "root"?: <len>}`: each pick crosses the edge's line at one place (a point square to the edge, the place an edge comes nearest to it, the place a plane cuts it); the wall runs between the two as the `middle` width with `before` and `after` from the edge's middle would, so it may pass the edge's ends (`root` as there). Refused: two picks at one place (`The two picks the flange's width runs between cross its edge at one place; …`), an edge or plane along the flange's edge.
- `length.to_point`, `width.from_point`, `width.to_point` (left out: false): a derived part's mount frame (`{"mount": "F7:mount(end_b)"}`) is read as a point, its origin, but a joint origin (`"F23"`) as its plane, which a wall or an edge not square to it reaches at another place. With `true` the joint origin picked as `to` or `from` is read as a point, its origin. [Convert to Features](../topics/convert-to-features.md) sets it where a joint origin takes a frame's place, so that the flange keeps its length and width; a joint origin picked as such stays its plane. The Flange panel does not show it, and an edit keeps it while the pick stays. Of no effect on a face, a line or a point.

#### Flange: an edge in several pieces

A flange or contour flange that covers only part of a straight edge (offsets, a width) trims the panel there and leaves the edge as free stretches on its sides. The trim returns each stretch as a line of its own with the source's piece number and the range 0 to 1, so `piece` and `range` name all of them alike. A boundary reference then carries `at`, a point of the panel's chart (the panel's own 2D coordinates, those of its sketch for a Face) on the stretch:

```json
{"type":"sheet_flange","body":"F3.b0",
 "boundary":{"panel":{"feature":"F3","slot":0},
             "curve":{"type":"sketch","sketch":"F2","segment":"c2[c1,c3]"},
             "piece":0,"at":[5,2]},
 "angle":1.5707963267948966,"length":{"mode":"tangent","value":10},"position":"inside"}
```

- **Resolving.** Among the pieces the reference names (its own or by an inherited alias), the one whose span lies across from the point: a straight piece when the point's foot on its line falls between its ends (an edit that moves the line square to itself keeps it), a curved one when it passes within 1 µm of the point inside its range; a piece itself before one that inherited its alias, then the nearest across. So the stretch follows the contour flange's offsets, a relief that shortens it, regeneration and reopening. A reference without `at` resolves by its piece number.
- **Refusals.** No piece holds the point (another flange covers it, or the stretch is gone): "the selected piece of the sheet's edge is no longer there: select the edge again", also when another stretch of the edge is left: the reference is never moved to a neighbouring stretch. Several pieces and no point (a reference by piece number alone): "the selected edge of the sheet runs in several separate pieces: select the piece you mean in the view again".
- **Picks.** [sheet_reference](../topics/queries.md#sheet_reference) writes `at` only where the piece number alone leaves several.

#### Flange: sizes in the view

The `preview` (and `edit_feature`'s) of a `sheet_flange` lists `flange_sizes`: where the Flange panel draws each of its sizes as a dimension in the view, named by the panel's input. Points and directions are `[x, y, z]` (mm, unit vectors; the flange's component's coordinates), each size drawn by the value the panel shows, so that the dimensions follow the panel without a new query. On one edge:

- `angle`: `{origin, axis, reference}`, a ring on the bend's axis at the middle of the bend; the definition's `angle` turns `reference` (the panel's flat continuation across the edge, or the Angle From plane's) right-handed about `axis` (the edge's canonical direction) onto the wall's direction.
- `length`: `{origin, direction}` along the wall's side at the bend's start end: from where `length.mode` measures (the tangent line, the inner or outer virtual sharp, the plane touching the bend's outer surface; along the inner surface for `tangent` and `inner`, the outer one for `outer` and `outer_tangent`) to the wall's end. Only for one bend with its wall (no hem, profile or cross-section).
- `start`, `end` (with `offsets`): along the edge, from its start and its end towards the flange.
- `relief_width`, `relief_depth`: the bend relief beside the flange's start (else its end), the definition's own or the rules': its width across it on the bend's start line, away from the bend's end; its depth along its middle from the bend's start line on the face (the stationary tangent, where `position` puts it) into the panel to the relief's tip. A Round relief's half circle lies inside the depth: its center is half the width short of the tip. A Tear relief (`slit`) has neither.

A flange on several edges (and one on one edge that keeps a corner gap short of a wall beside its end, built the same way) lists `angle` and `length` only, at the first edge of its Edge list (`boundary`), as one Angle and one Length apply to every edge: placed as for a flange on that edge alone, its bend from where the wall's root starts to where it ends there. Not listed for a hem or a flange on a Lofted Flange's sheet. Listed also when the flange failed after its bend was placed, and kept in the result store with the result. (A Contour Flange's sizes: [sheet_contour_flange](../topics/feature-definitions.md#sheet_contour_flange).)

#### Flange: on a Lofted Flange's sheet

A Flange or a Hem (`sheet_flange`, with or without `hem`) goes on a straight edge of a [Lofted Flange](../topics/feature-definitions.md#sheet_lofted_flange)'s chart (`boundary` a curve `g<1400000+>` of the lofted flange, a piece of the edge after cuts) that lies on one flat facet:

```json
{"type":"sheet_flange","body":"F5.b0",
 "boundary":{"panel":{"feature":"F5","slot":0},"curve":{"type":"generated","feature":"F5","slot":1400001}},
 "angle":1.5707963267948966,"length":{"mode":"tangent","value":15},"position":"edge"}
```

The chart is laid in the facet's plane and the flange made as on a planar panel; its setback and reliefs must stay on that facet (cut through the thickness at right angles to it), so on a facet that narrows away from the edge use `position: edge` or offsets. The bends and walls are built on a strip of the facet along the edge, and what the body does not hold of them (with the wedge where the transition's wall along the profile slants off the square of the edge) is joined to it; the Flat Pattern (the lofted flange the fixed panel) lays each flange flat beside its facet, its `bends` entries with their allowance. Refused in words: an edge that is curved or not on one flat facet, a flange on several edges or a run of edges, a half open corner, a flange on the lofted flange's flanges, a setback or relief that reaches past the folds beside the edge, a bend or wall that runs into the transition, a fixed panel other than the lofted flange in the Flat Pattern. Such a flange lists no `flange_sizes`.
