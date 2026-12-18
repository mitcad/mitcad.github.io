# `sheet_bend`

The five operations below use `add_feature` and `edit_feature`, ordinary parameters, preview, Undo and persistence.

A feature definition of type `sheet_bend` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Folded sheet features](../topics/folded-sheet-features.md).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `teardrop` |  |  |  |  | one bend of `pi + alpha` and a straight wall coming back towards the panel: the inner corner of the wall's end lies `g` above the panel and its outer corner at `L`, i.e. `s sin(alpha) = r (1 +`… |
| `rope` |  |  |  |  | a bend of `pi + alpha` with `cos(alpha) = (g + t) / (2 r + t)`, at once a bend of `alpha` the other way, then a wall `g` above the panel, parallel to it, of `L - a - (2 r + t) sin(alpha)` (not negative). |
| `double` | value | ° |  |  | the wall folded back over itself: 90 degrees, a wall of `g + t`, 90 degrees, a wall of `L - 2 a` over the panel, 180 degrees and a wall of `L - a - t - s` back under it, ending `s` short of the first wall. |
| `flat` | value | ° |  |  | `{"form":"flat"}` or `{"form":"flat","gap":g}`, one bend of 180 degrees whose inside radius is half the gap and a wall of `L - g/2 - t` back over the panel. |
| `open` |  |  |  |  | `{"form":"open","gap":g}`, the same with its gap. |
| `rolled` | value | ° |  | no | `{"form":"rolled","angle":a,"radius":r}` (`radius` optional: else the flange's, else the rule's), one bend of `a`, more than 180 degrees and less than a full turn, and no wall; the flange's length… |

Lengths are in mm and angles in radians; every length, angle, count and factor is a value (a number or an expression). A blank Required means the reference does not say; `type` is always required.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "angle": 1.5707963267948966,
    "body": "F3.b0",
    "moving": {
      "curve": {
        "segment": "c4[c3,c1]",
        "sketch": "F4",
        "type": "sketch"
      },
      "panel": {
        "feature": "F5",
        "slot": 0
      }
    },
    "moving_body": "F5.b0",
    "port_mode": "tangent_ports",
    "stationary": {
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
    "type": "sheet_bend"
  }
}
```

## In the reference

The five operations below use `add_feature` and `edit_feature`, ordinary parameters, preview, Undo and persistence. They consume a valid native sheet; an invalid or blocked upstream sheet is an error. Body references edit their component definition, including all occurrences of that definition. Geometry, semantic domains, ownership and body consumption publish atomically.

A boundary is `{panel:{feature,slot},curve:SheetCurveId}`. Sketch curves use `{type:"sketch",sketch:"F2",segment:"c2[c1,c3]"}`; generated curves use `{type:"generated",feature:"F4",slot:13}`. Optional `piece` and directed `range:{first,last}` disambiguate a split reference; an optional `at:[u,v]` (a point of the panel's chart on the piece) chooses among fragments that share both (see "Pieces of one edge beside a partial flange"). A missing or ambiguous reference fails instead of choosing the first or nearest boundary. The graph records full-side coplanar adjacency even when the kernel merges physical caps.

```json
{"type":"sheet_flange","body":"F3.b0",
 "boundary":{"panel":{"feature":"F3","slot":0},
             "curve":{"type":"sketch","sketch":"F2","segment":"c2[c1,c3]"}},
 "angle":1.5707963267948966,"length":{"mode":"tangent","value":15},
 "position":"inside","offsets":{"start":3,"end":4},
 "relief":{"type":"rectangular","width":2,"depth":3}}
```

Flange requires a straight free material boundary. Length modes are `tangent`, `inner` and `outer`. The straight length is respectively entered length, length minus `r*tan(abs(angle)/2)`, or length minus `(r+t)*tan(abs(angle)/2)`; it must not be negative, and a straight length of 0 makes a flange of its bend alone, with no wall (a rolled hem). Positions `inside`, `outside` and default `bend_line` place the stationary tangent at minus the outer setback, minus the inner setback, or minus half the allowance. The signed angle is nonzero and less than a full turn either way (a flange may bend past 180 degrees, Bend and Fold stay at most pi): a flange of 180 degrees or more is a hem, whose inner and outer virtual sharps do not exist, so `inner`, `outer`, `inside` and `outside` refuse it. Its developed length is the bend allowance `abs(angle) (r + K t)` for any angle. Two more references (the `.f3d` flanges) use the bend's outer extent `X = (r+t)*sin(min(abs(angle), pi/2))`, how far its outer surface reaches past the stationary tangent: position `side_tangent` places the stationary tangent at minus `X`, so the outer surface touches the side plane through the selected boundary (normal to the panel) and does not pass it, and length mode `outer_tangent` measures from the plane touching the outer surface normal to the wall, a straight length of the entered length minus `X`. At 90 degrees they equal `inside` and `outer`. Where the flange's trim of its panel reaches the seam between that panel and a bend (a flange on an edge next to an earlier flange, or on the side edge of a flange's wall), the trim goes on through that bend, developed, so the bend ends where the panel now ends: a rectangular relief of the trim's depth at the corner. Position `edge` (the imports' flanges whose bend starts at the edge) places the stationary tangent on the selected boundary, so the panel keeps all its material. Where a side of the panel meets the selected boundary at another angle than 90 degrees, an end of the whole boundary (no offset, no overhang) follows that side on to the stationary tangent line: the trim takes the panel's material beside the bend's end (where the side meets the boundary at more than 90 degrees, followed while it runs straight inward, also past a short side before it), so the side runs on to the line at its own angle, and the bend and its wall span the panel's material along that line, wider or narrower than the boundary by how far the side leans over the setback. An end with an offset keeps its relief and its place. Positive bends move towards the material front-to-back normal; signs do not change the rule's reference side. Optional `radius` overrides the inside-radius rule. Thickness and K always come from the referenced rules.

Omitted offsets are zero. Start/end are nonnegative distances along the canonical axial direction `e`, chosen with `e cross outward = material normal`. They leave positive axial width. Instead of offsets a flange may take `"width": {"type": "middle", "before": b, "after": a}`: it covers `b` from the boundary's midpoint towards the start of `e` and `a` towards its end. Such a width may pass an end of the boundary: the bend covers the boundary only, and the wall continues past it beside the bend, cut back at its root by the relief depth so that the bend's side stays free (the `sheet_reference` answer for a straight boundary gives its `axial` start and end, where these are measured from). An optional `"root"` in the width sets that cut-back instead; `0` starts the overhangs at the bend's moving tangent line, beside the bend's side (the `.ipt` flanges' overhangs); it must not be negative. Endpoints inside material receive reliefs outside the selected axial interval, opening through the moving side to its free boundary. Explicit `relief` overrides the complete `bend_relief` rule. Width is the actual positive clearance. Depth is penetration behind the stationary tangent and must be positive (it was at least one thickness before, a convention rules of half a thickness do not follow). Rectangular relief has a flat termination; round relief has a semicircular end and its depth includes that tip, so depth must also exceed half the width. A flange spanning the whole edge does not need endpoint relief. A `slit` relief (the panels' Tear) slits the bend zone at the end without removing material: its width and depth are not used (0 is taken), and the slit is 0.00001 mm wide (see "Tear bend relief" in commands.md). A saved bend `tear` keeps its original rectangular slot, width, depth and curve references, with a warning. It can be edited in place or changed to another shape; a new definition cannot choose `tear`.

**Hem forms of a flange.** An optional `"hem"` makes the flange a hem whose bends follow from its sizes: `{"form":"teardrop", "gap":g}`, `{"form":"rope","gap":g}` or `{"form":"double","gap":g, "setback":s}` (parameter slots `hem.gap`, `hem.setback`), and `flat`, `open` and `rolled` (below). The flange's `length` is then the hem's length `L`, measured from the plane touching the first bend's outer surface normal to the panel (the length mode must be `outer_tangent`), its `radius` (or the rule's) the inside radius `r` of every bend, and its `angle` gives only the side it folds to (its sign); `t` is the thickness, `a = r + t`.

- `teardrop`: one bend of `pi + alpha` and a straight wall coming back towards the panel: the inner corner of the wall's end lies `g` above the panel and its outer corner at `L`, i.e. `s sin(alpha) = r (1 + cos(alpha)) - g` and `s cos(alpha) = L - a (1 + sin(alpha))` for the wall `s`. The radius must be more than half the gap and `L > 2 a`.
- `rope`: a bend of `pi + alpha` with `cos(alpha) = (g + t) / (2 r + t)`, at once a bend of `alpha` the other way, then a wall `g` above the panel, parallel to it, of `L - a - (2 r + t) sin(alpha)` (not negative). The radius must be more than half the gap.
- `double`: the wall folded back over itself: 90 degrees, a wall of `g + t`, 90 degrees, a wall of `L - 2 a` over the panel, 180 degrees and a wall of `L - a - t - s` back under it, ending `s` short of the first wall.

The forms of the Hem command fold in one bend and set its radius themselves (the flange's `radius` is not used):

- `flat`: `{"form":"flat"}` or `{"form":"flat","gap":g}`, one bend of 180 degrees whose inside radius is half the gap and a wall of `L - g/2 - t` back over the panel. The gap is the smallest the model builds, 0.1 times the thickness unless typed.
- `open`: `{"form":"open","gap":g}`, the same with its gap.
- `rolled`: `{"form":"rolled","angle":a,"radius":r}` (`radius` optional: else the flange's, else the rule's), one bend of `a`, more than 180 degrees and less than a full turn, and no wall; the flange's length and its mode are not used. Parameter slots `hem.angle` (an angle) and `hem.radius`.

They give the bends and walls of the flanges the imports made of these hems before: a flat or open hem the flange of 180 degrees whose inside radius is half its gap, its length from the outer tangent; a rolled hem the flange of its angle with a length of 0 from the tangent line (one of 180 degrees or less stays that flange). The imports write these forms, so that an edit shows the hem. Refused in words, the wall of the hem's edge painted on hover (the refusal's place): a gap of 0, a length short of the bend's outer radius (`an open hem's length must be at least its bend's outer radius, 3.0000 mm`), a rolled angle of 180 degrees or less or a full turn, a radius of 0, an edge that is not straight (`A hem goes only on a straight edge of the sheet.`); likewise the teardrop's and rope's radius not more than half the gap and the lengths of the forms above.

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

```json
{"type":"sheet_bend","body":"F3.b0","moving_body":"F5.b0",
 "stationary":{"panel":{"feature":"F3","slot":0},
               "curve":{"type":"sketch","sketch":"F2","segment":"c2[c1,c3]"}},
 "moving":{"panel":{"feature":"F5","slot":0},
           "curve":{"type":"sketch","sketch":"F4","segment":"c4[c3,c1]"}},
 "angle":1.5707963267948966,"port_mode":"tangent_ports"}
```

Omitted `moving_body` means `body`. On one body, `virtual_sharp` inserts the finite allowance strip at a full shared coplanar seam and moves the unique detachable branch. Separate bodies use `tangent_ports`: their already placed full-span ports must agree with the requested radius, angle and material sides. Both bodies must have the same owner and the same rule reference. Success keeps the stationary BodyUid and consumes the moving body once; failure retains both. An omitted port mode is resolved and persisted from this body relationship. Radius and relief overrides use the Flange forms. Graph cycles, another path to the stationary domain, incompatible ports or insufficient material fail.

```json
{"type":"sheet_bend","body":"F3.b0","moving_body":"F5.b0",
 "stationary":{"panel":{"feature":"F3","slot":0},
               "curve":{"type":"sketch","sketch":"F2","segment":"c2[c1,c3]"}},
 "moving":{"panel":{"feature":"F5","slot":0},
           "curve":{"type":"sketch","sketch":"F4","segment":"c4[c3,c1]"}},
 "angle":0.7853981633974483,"port_mode":"double","fixed":"stationary"}
```

Port mode `double` joins two parallel panels of separate bodies by a jog: two opposite bends of `|angle|` each (more than 0, at most 90 degrees, inside radius `radius` or the rule's) and a straight panel between them. The two straight boundaries face each other (their panels' material on either side, outward directions opposite), cover the same axial interval (or overlapping ones with `extend`, commands.md "A double bend's Extend") and their panels lie in parallel planes `h` apart. The first bend starts on the `fixed` boundary (`stationary`, the default, or `moving`), whose panel keeps all its material, and turns towards the other panel's plane; with the middle radius `rm = r + t/2` the straight between the bends is `(h - 2 rm (1 - cos angle)) / sin angle` long and the second bend ends `2 rm sin angle + straight cos angle` from the fixed boundary, where the other panel is cut back to (through the bends seamed to it along the cut, developed, as a flange's trim does). A straight that would be zero or negative (the panels too close for the bends), a second bend ending short of the other panel, boundaries of different extent and panels in one plane are refused. A moving body whose front surface lies on the other side of the stationary body's takes the stationary body's front and back (its charts keep their material coordinates; a moving body with bends of its own is then refused). The jog's panel is `{feature, slot 0}`, its bends slots 0 and 1 of the feature. Between panels of one body the jog would close a loop of material, which the sheet model does not develop: refused. Unfold, Refold and the Flat Pattern develop the jog like any other bends.

A mirror or pattern of a face that made new sheet bodies (a `sheet_face` without `body`, alone in its objects) copies each of those bodies as a new sheet body of the pattern (`F<pattern>.b<k>`), its panels moved by the element's transform (a mirror turns the material's side with the planes) and renamed as the pattern's, slots offset by 100000 per copy, rebuilt from the moved panels. A pattern whose copies are all of one straight `sheet_cut` cuts the copies clear of the bends' seams in one operation and the others one by one after them: the same result as one copy after another.

```json
{"type":"sheet_fold","body":"F3.b0","panel":{"feature":"F3","slot":0},
 "line":{"sketch":"F4","curve":"c1"},"stationary_side":"left",
 "angle":1.5707963267948966,"position":"bend_line",
 "relief":{"type":"round","width":2,"depth":3}}
```

`stationary_side` is explicitly `left` or `right` relative to that line. The selected finite interval divides the panel into stationary material, a finite allowance strip and moving material. Interior endpoints use the same explicit relief policy. Existing connected bends move rigidly with their branch; their original sign, radius and material parity remain unchanged. The line may cross holes and cut windows of the panel: the bend's two lines then run through material in stretches, each stretch its own piece of the generated curve (numbered along the bend's axis) with a seam of its own, and the bend's strip keeps the openings. The line may also cross edges at angles other than 90 degrees, or run past the outline: the bend's strip is bounded by the outline (the crossed edges continued across the strip), so its two tangent lines can end at different places along the line, and each seam covers the part of its line that has material. An end of the line that lies on the outline or past it gets no relief; where an edge oblique to the line carries material past that end within the bend's reach (the line drawn exactly from edge to edge of a trapezoid), the bend and the moving panel run on past the end, so the whole side folds and its edges stay straight across the strip. The flat pattern of such a fold is the outline it was folded from. A seam that still cannot pair is refused with the bend's name and the boundary curve where the two sides of the seam part. An earlier bend's seam on the panel that lies past the fold's near tangent along the line's extent (or an inside end's relief) is refused: "fold strip crosses an existing tangent port". One wholly beside that extent, past the line's ends where the fold cuts nothing out, stays on the panel it is on (a folder blank's flaps fold one by one, beside each other's seams). A fold whose two sides an earlier bend also joins (a first fold whose line crossed both arms of a U- or V-shaped panel, then a fold between the arms) cannot turn one half of that bend and keep the other: it is refused naming the earlier feature as the browser shows it and what to do instead, e.g. "This fold would also have to bend SheetFold1, whose bend joins both sides of the fold line. Fold here before SheetFold1, or make SheetFold1 with a separate line on each side." A `sheet_bend` whose moving panel such a bend joins to the stationary one is refused the same way.

```json
{"type":"sheet_corner_chamfer","body":"F3.b0",
 "corners":[{"panel":{"feature":"F3","slot":0},
   "incoming":{"type":"sketch","sketch":"F2","segment":"c1[c4,c2]"},
   "outgoing":{"type":"sketch","sketch":"F2","segment":"c2[c1,c3]"}}],
 "distances":{"first":2,"second":3}}
```

`sheet_corner_round` uses the same corners and `radius` instead of `distances`. Incoming/outgoing follow the directed material contour and meet at one vertex; the first chamfer distance measures away from the vertex along incoming, the second along outgoing. Optional `incoming_piece`/`outgoing_piece` disambiguate source pieces. A corner beside a bend, where one boundary is the panel's tangent line to a bend (a wall's side or a face's side meeting the bend line at another angle than 90 degrees), is a corner of the developed outline: the bend is opened into the panel's plane, the corner is the one between the panel's other boundary and the bend's side, and the round or bevel is removed from every chart in that plane as `sheet_cut` removes regions; the bend then folds again. The bend's side (and the side of the panel beyond the bend, where it runs on in line) is trimmed with the panel's, and the Flat Pattern has the rounded outline. It is refused in words when it is larger than that straight side allows (`The corner beside the bend is larger than the bend's straight side allows; make it smaller.`), for an inside corner (it would add material across the bend), between two bends (Corner Relief's), where the bend's side is not straight there, and where it would remove a whole wall or bend. Other tangent-port corners (a seam between coplanar panels) are rejected. A corner may take a whole adjacent boundary, to its far vertex; a longer one is refused, unless the contour continues on an arc beyond it: then a round takes that side whole and is tangent to the arc. All corners of one feature are found on its input sheet. Convex corners remove material; concave hole corners add the bounded wedge and reduce the void. Oversized, degenerate or ambiguous corners fail. Saved `corner_slots` retain removed selections as tombstones, so reordering or readding a corner does not change its provenance.

`sheet_state` keeps its reference-frame `panels` projection and additionally reports authoritative `charts`, `bends`, `joins`, `opened` and curve `lineage`. Charts have a tagged panel/bend domain ID, exact bounded material curves and a plane or cylinder embedding. Plane `front_to_back_sign` is `positive` or `negative`; this is independent of chart winding and remains explicit when a bend is opened by the geometry primitives. A failed or disconnected folded result publishes no partial pieces and blocks only the intended input sheets.

### Walls of one sheet that meet

A flange (or another folded feature) whose walls meet walls of the same sheet that no bend joins them to is built only where they touch along a line or at a point: a full open corner, the closing wall's end on the corner line of the other wall at the exact inside dimension, is accepted as it is, neither fused nor its faces merged. Walls that touch over a face (a half open corner) are refused, `sheet walls SheetFlange1 and SheetFlange3 touch over a face, which a sheet body cannot hold: leave a seam gap between them`; walls that pass into each other (more than 1e-6 mm deep) are refused, `sheet walls SheetFlange1 and SheetFlange3 pass through each other`. A wall is named by its feature, a further wall of it `SheetFlange3 (wall 2)`, a bend `SheetFlange1 (bend)`. No clearance is added. Each wall is compared with its holes: a tab through a slot that is in the other wall when the flange is built (cut before it, or drawn as a hole in the flange's own profile) passes; a slot a later feature cuts does not count, and the refusal of a flange on one edge says so (A tab through a slot). See the sheet-metal contract.

### Corner joints of a closing flange

A `sheet_flange` whose wall closes against another wall of the same sheet (the last side of a box section) takes `corner`, the joint the two walls make: `"open"` or `"half_open"` (left out: the wall's end is free; the list is open for further joints). With a corner the flange's `length` is the inside dimension of the closed section, measured by `"mode": "inner"` (other modes, and a `hem` with it, are refused), and the joint sets the wall's end from the sheet's thickness `t`:

- `open`: the wall ends on the other wall's inner surface, the two walls meeting only along the corner line (a full open corner, whose outer V is welded); the body holds them as they are.
- `half_open`: the wall reaches `t / 2` further, over half of the other wall's end. Walls that touch over a face do not make one sound body, so the other wall is cut back by a seam of 0.00001 mm (10 nm) where the wall lies over it (its new end the flange's generated curves 60 to 63); that seam is the only clearance. The other wall is the flat wall normal to the flange's wall whose material lies under the wall's last `t / 2` and whose end lies on its surface; none, or more than one, refuses the flange.

```json
{"type":"sheet_flange","body":"F3.b0",
 "boundary":{"panel":{"feature":"F5","slot":0},"curve":{"type":"generated","feature":"F5","slot":51}},
 "angle":1.5707963267948966,"length":{"mode":"inner","value":10},"position":"outside",
 "corner":"half_open"}
```

On a 1 mm sheet with Outside flanges of Inner Length 10 on both long edges of a 10 mm wide base, this third flange closes the 10 x 10 section: its wall reaches 0.5 mm over the first wall's end, and the first wall ends 0.00001 mm under it; the inside stays 10 x 10. The Flat Pattern keeps the two walls at the strip's two ends.

### A flange's profile sketch

The sketch is read in the wall's own sketch frame: its origin on the wall's root line (the bend's moving tangent line) at the middle of the selected boundary, `x` along that line (against the boundary's canonical axial direction `e`) and `y` along the wall away from the bend, on the wall's front surface. Its `x` axis is the bend line:

- the wall is the one region of the sketch with a straight side on the bend line and its material above it (holes in it stay holes; regions away from the line are not used). That side, drawn by one line or by several in a row, is the bend's span: it lies within the boundary (from `-L/2` to `L/2` for a boundary `L` long), and the flange's `offsets` are where it leaves the boundary free, with the reliefs a flange with offsets gets;
- the rest of the outline may slant, taper, curve (lines, arcs, circles, ellipses and splines) or pass the boundary's ends beside the bend (an overhang, as a width from the middle makes one; it starts at the bend's moving tangent line);
- the outline's curves name the wall's edges (`{"type":"sketch", "sketch":"F5","segment":…}`), its side on the bend line is the flange's generated curve 53, as the rectangular wall's root.

The flange keeps one bend: a `profile` takes no `offsets`, `width`, `hem` or `corner` (refused in words), and its `length` is not used. A region across the bend line, none or more than one with a side on it, a side on the line in more than one place, or one past the boundary's ends is refused in words without ids, as `The flange's profile crosses the bend line; the wall's outline must stay on the wall's side of it.` Editing the sketch updates the flange, Unfold and the Flat Pattern; the profile's 2D outline is used wherever the sketch lies.

After the sheet's edge moves (a base sketch's dimension changed) or the flange's angle, radius or position changes, the sketch lies on the wall when it is opened and shown; its curves stay where they are in the wall's frame. Until a flange names the sketch (while a new flange's profile is drawn) the plane is the frame stored with it. A design from an earlier version whose profile sketch lies on a fixed construction plane of its own (one no other feature refers to) gets the `flange_wall` plane when it is opened, with the same frame, so nothing moves in the wall's frame. A flange whose sketch the user put on another plane, and that no longer lies on its wall, warns `The flange's profile sketch no longer lies on its wall; Edit Profile in the Flange panel puts it back there.`

```json
{"cmd":"sheet_flange_profile",
 "def":{"type":"sheet_flange","body":"F3.b0",
        "boundary":{"panel":{"feature":"F3","slot":0},
                    "curve":{"type":"sketch","sketch":"F2","segment":"c2[c1,c3]"}},
        "angle":1.5707963267948966,"length":{"mode":"tangent","value":15},
        "position":"inside"}}
```

`sheet_flange_profile` makes a flange's profile sketch from its definition `def` (as `add_feature` takes it; its values may be expressions), read against the sheet at the timeline marker (while a Flange is edited the marker stands just before it): a hidden `flange_wall` construction plane on the wall and a sketch on it (`Plane1`, `Sketch2`), both at the marker, before the flange, in one undo step `Add Sketch2 as a flange's profile`. The sketch holds the wall the flange's length and width give now: a rectangle over the part of the boundary the bend covers (an overhang past the boundary's ends is left to the sketch), its two corners on the bend line fixed there, its sides vertical, its far side horizontal and its length along the wall a dimension (a flange without a wall starts with 10 mm). For a `def` that has a `profile` already, the command makes that profile's plane a `flange_wall` plane (a fixed plane of an earlier design) with its stored frame where the definition's angle, radius and position put the wall (`Move Plane1 onto the flange's wall`; nothing when it is such a plane there already; a sketch that is not on a fixed or `flange_wall` plane of its own is refused). Once the flange is in the timeline, the plane follows the flange as it is there. It answers `{"sketch":"F5","plane":"F4","added":2}` (`added`: the features it put before the flange, 0 when it moved the plane). The flange then names the sketch: `"profile":"F5"`.

### A flange along a straight run

`"run": true` on a `sheet_flange` of one edge makes its edge the straight run of its `boundary`: the boundary and the boundaries before and after it in its loop that continue it in a line and are joined to no other domain (a face over collinear sketch lines has a wall per line). The flange is then one bend and one wall along the whole run, its offsets and width measured along the run (a width from the run's middle), the face cut back along all of it, as on a body whose edge there is one (the `.f3d` import's flange on such an edge). A run that is the boundary alone is the plain flange. It is refused with `boundaries`, a corner gap or miters, a `profile`, and at position `edge` (the bend needs a setback line to cut back to). Left out it is false and not written.

`"relieve_ends": true` gives a flange over its whole boundary (no `offsets`, `width` or `profile`) the bend relief at each end where the panel goes on along the bend line (the outline turns away from the material there, a concave corner, or goes on straight past the end): that end is an offset end of the relief's width, the relief cut there as at any offset end, so the bend never meets unbent material. A Tear (`slit`) sets the end in by its width too and slits the material at the flange's end; the material between the slit and the corner stays flat (a Tear of no width: by its clearance). Ends at convex corners stay whole. The `.f3d` import sets it on its edge flanges (their bend relief). Left out it is false and not written.

### A flange on several edges

Edge `k` (0 is `boundary`) has the flange's bend slot `k` and wall panel slot `k`, its curves numbered from `100 k` as a single flange's (the bend's strip `40` to `43`, the wall's sides `50`, `52`, far end `51`, root on the bend `53`). Connected edges make a chain or a closed loop. Edges that meet none of the others are not refused: each chain, loop or lone edge gets walls of its own in the one feature, its free ends as a single flange's, so that the flange builds as the same flanges added one at a time (each edge whole, without offsets) would; only the walls of one feature do not see each other as existing flanges. Walls of two groups that run into each other are refused by the construction, naming them, with the advice to change the angle, length or position or to put those edges in flanges of their own. More than two edges at one corner, or edges that leave a corner the same way, are refused in words, the walls of the edges there and the corner as the refusal's places. The same holds for a Contour Flange on several edges.

The `sheet_reference` answer for the edge between a panel's wall and the face the kernel joins from the coplanar caps of several panels (named after one of them, a flat sheet of several panels in one plane) is the wall's boundary, as for the edge between the wall and its own panel's surface: the panel named by the cap and the wall's panel lie in one plane.

**Corner gaps.** The sheet's state records each corner gap (`gaps` in the `sheet_state` query: the two panels, `panels`; the corner's line, `line`; the gap, `width`): Convert to Sheet Metal one at each rip (the rip's edge), a flange on several edges one at each corner between its walls (the line in the corner's bisecting plane along the walls from where their roots meet). Two edge ends on the two panels of a recorded gap face each other across it when both lie at the same place along its line, neither further from it than the gap and twice the thickness: they are one corner, its point (for a refusal's places and the `sheet_flange_corners` query) where the two edges' lines come closest. So the rim edges of a converted tray, or of a tray whose walls are a flange on several edges, take one flange whose walls meet mitred at the corners. A gap is never guessed from the ends' distance: ends of panels with no recorded gap between them meet only as above. A state without `gaps` (from before them) reads as one with none; a design saved before them records them when it is recomputed, its geometry unchanged.

Where two edges meet, their walls are mitred. Sheet walls are cut normal to their surfaces, as a laser cuts them, so a miter is a straight cut of each wall where a plane meets the surface of it that reaches further:

- `"miter": "bisect"` (the default): the plane bisecting the corner, the one through the walls' root lines (where the two lines in the middle of the walls' thickness come closest) normal to the difference of the two edges' directions away from the corner. Each flange stays on its side, `corner_gap / 2` off it: its wall is cut there, and its bend ends square where all its material clears the plane. Two walls at an angle then meet at most along a line with a gap of 0 (an open corner); two walls in one plane (flanges on the sides of two faces that a bend joins, both turned to the inside of that bend) meet exactly on the bisecting line and need a gap above 0.
- `"earlier_runs_past"` / `"later_runs_past"`: the wall of the edge earlier (later) in the list runs on to the other wall's outer surface and the other wall ends `corner_gap` short of the passing wall's inner surface; both bends end at the bisecting plane as above. Not for walls in one plane, and the gap must be above 0 (walls that touch over a face make no sound body).
- `corner_miters`, `[{"edges": [0, 1], "miter": "later_runs_past"}]`, sets one corner's miter in place of `miter`.

`corner_gap` (a length, expression allowed) is the gap at the corners; left out it is the sheet's thickness. Where a corner shortens a bend, the face beside it is cut back to the bend's tangent line up to the edge's end (generated curves `70` to `73` at the edge's start and `80` to `83` at its end, plus `100 k`), across a bend there as a flange's trim goes on through it; the wall runs on past its bend's end (its root there free: curves `55` before, `56` after the bend) to the miter, also beyond the edge's end where the corner lets it (a hopper's walls leaning outward), the miter's edge the curve `58` at the edge's start and `59` at its end. A free end of the flange that meets an existing flange of the sheet across a bend ends `corner_gap` short of that flange's wall, which is never cut; a single-edge flange with `corner_gap` does the same. The end lies at an end of a bend's tangent line (on either side of the bend), and across the bend lies either a wall of another flange (the end lies where that flange's bend starts, or on the far side of a bend from a flange's wall): that wall runs past, and this flange's wall and bend keep `corner_gap` short of its surface; or a panel with another flange on the edge that meets this end across the bend (its bend ends across from the end, at most that flange's setback away, where its trim cut the bend across back): this flange keeps `corner_gap` short of that flange's wall, and where the two walls lie in one plane (or touch face to face) short of the plane square to that flange's edge through the farthest its wall and bend reach towards this end; walls in one plane need a gap above 0, else the flange is refused in words. A flange on several edges, or with a `corner_gap`, covers each edge whole with a plain wall: `profile`, `hem`, `corner`, `offsets` and `width` are refused, as are Position `edge` and a length that leaves no wall. Every edit of the edges, the faces they lie on, the length, angle, radius or position recomputes the miters; Unfold and the Flat Pattern develop the walls with their gaps. At a corner across a recorded gap the walls are mitred exactly as at a touching corner: Miter, `corner_miters`, `corner_gap`, a negative `angle` (Flip) and every Position work unchanged, and each new wall and bend stays on its side of the corner's bisecting plane, clear of the gap's other panel. Walls that still meet are refused naming the flanges (`sheet walls SheetFlange3 and SheetFlange3 (wall 2) pass through each other. Make the Corner Gap larger, or change the flange's angle, length or position so that its walls clear each other at the corners.`).

The refusals at a corner (walls that still meet, a gap that leaves no room for a wall or a bend, a miter the corner cannot take, a corner's miter on edges that do not meet) say what is wrong in words; their `places` ("What a message says") are where it is, in the flange's body as it was before the flange: the side faces its edges were picked by (`F3:sheet_side0(F2:sheet_curve(c1[c4,c2]))`), the front face of an existing flange's wall or bend it meets (`F5:sheet_front(0)`), and the corner's point. The application paints them while the pointer is over the message.

The query `sheet_flange_corners` gives the corners a flange on several edges would have, for the Flange panel's per-corner Miter: `{"query": "sheet_flange_corners", "body": "F3.b0", "edges": [boundary, …]}` (the boundaries as the definition gives them, on the sheet at the timeline marker) answers `{"body": …, "corners": [{"edges": [0, 1], "at": [x, y, z]}, …]}`: each pair of the edges that meet, by their indices, and the corner's point (the middle of the two ends on the front surface). Edges that meet none of the others have no corner; more than two edges at one corner are refused in words. The panel takes a picked corner (an edge or a vertex) as the corner nearest the pick.

```json
{"type":"sheet_flange","body":"F3.b0",
 "boundary":{"panel":{"feature":"F3","slot":0},"curve":{"type":"sketch","sketch":"F2","segment":"c1[c4,c2]"}},
 "boundaries":[{"panel":{"feature":"F3","slot":0},"curve":{"type":"sketch","sketch":"F2","segment":"c2[c1,c3]"}},
               {"panel":{"feature":"F3","slot":0},"curve":{"type":"sketch","sketch":"F2","segment":"c3[c2,c4]"}}],
 "angle":1.5707963267948966,"length":{"mode":"tangent","value":10},"position":"inside",
 "corner_gap":1}
```

On a 1 mm sheet (inside radius 1, K 0.44) of 40 x 30, these Inside flanges of 10 mm on three edges meet at two corners: each wall ends on the 45-degree line through the corner, its inner corner `1/sqrt(2)` mm short of it, and each bend ends where its tangent line on the face meets that line, shifted the same.
