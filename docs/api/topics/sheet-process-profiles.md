# Sheet process profiles

A sheet part's **process profile** says what it is made of and how. Its sheet rules hold it, together with the rules that go with it: the allowance method, the kerf and the flute. The logic that depends on the process is in the profile: the commands it offers (the [sheet_process](../topics/queries.md#sheet_process) query), its output layers and its joint defaults.

- `metal` (the default): folds with a bend allowance; hems and reliefs.
- `board` (cardboard, corrugated board, folding carton, corrugated polypropylene): folds at creases, with a crease table or a measured allowance or deduction per fold; glue flaps ([add_glue_flap](../topics/commands.md#add_glue_flap)), standard boxes ([add_standard_box](../topics/commands.md#add_standard_box)), die lines.
- `laser_sheet` (plywood, MDF, acrylic): plates are ordinary solids of the sheet's thickness, joined by finger joints ([finger_joint](../topics/feature-definitions.md#finger_joint)), T-nut slots ([t_nut_slot](../topics/feature-definitions.md#t_nut_slot)) or mortises and tenons. Its parts do not fold in the fold engine; its one bend is a kerf bend (a living hinge, [Kerf bends (living hinges)](../topics/sheet-process-profiles.md#kerf-bends-living-hinges)).

```json
{"cmd": "add_feature","def":{"type":"sheet_rules","process":"board","flute":"C",
 "thickness":4,"bend_radius":0.5,
 "allowance":{"type":"crease_table","rows":[
   {"thickness":4,"flute":"C","direction":"across","deduction":3.2},
   {"thickness":4,"flute":"C","direction":"along","side":"inner","allowance":5.1}]},
 "kerf":0.1,"reference_side":"front",
 "bend_relief":{"type":"round","width":1,"depth":2},
 "corner_relief":{"type":"round","width":1,"depth":2}}}
```

The [sheet_rules](../topics/feature-definitions.md#sheet_rules) fields of the profile:

| Field | Meaning |
|---|---|
| `process` | `metal`, `board` or `laser_sheet`. Left out, the rules' component's material gives it: the material's own `sheet_process` (`create_material` and `edit_material` take it, null takes it away), else its class's (metal for Metal, laser sheet for Wood and General Plastic), else metal. Board is never taken from a class: a board material says so by its own `sheet_process`. |
| `kerf` | mm, at least 0, default 0: the width the cutting beam takes away. Cut sheets compensate each part for its own rules' ([Kerf compensation of cut sheets](../topics/sheet-process-profiles.md#kerf-compensation-of-cut-sheets)), and a kerf bend's slits take it as their width when the lattice gives none. |
| `flute` | The board's flute, for the crease table. |

The Materials window's **Sheet Process** (By Class, which names the class's profile, or Metal, Board, Laser Sheet) sets a material's `sheet_process` (`edit_material`).

## Allowance methods

Every method of a rules feature's (or a fold's own) `allowance` gives a fold an effective K-factor, the neutral surface's place in the thickness, so the fold engine, Unfold and the Flat Pattern develop each fold the same way. A measured value is of a 90 degree fold; other angles use the same neutral radius (`allowance / (pi / 2)`), so the K-factor is `(allowance / (pi / 2) - r) / t`.

- `{"type":"k_factor","k":0.44}`: K in `[0,1]`.
- `{"type":"bend_allowance","allowance":3.5}`: the measured flat length of a 90 degree fold.
- `{"type":"bend_deduction","deduction":0.2}`: the measured deduction of a 90 degree fold; the allowance is `2 (r + t) - deduction`. A nearly sharp crease (a deduction close to 0) needs more than K = 1 gives: the neutral surface then lies outside the material, which the fold engine takes (the kernel maps the bend's chart by any positive neutral radius). A deduction for which the fold develops to 0 mm or less is refused in words ("the measured fold gives no bend allowance: …").
- `{"type":"crease_table","flute":"C","direction":"across","rows":[…]}`: each row is `thickness`, optional `flute`, `direction` (`along` or `across` the flutes, `any` when left out), `side` (`inner` when the sheet's front ends up inside the fold, `outer`, `any`) and exactly one of `allowance` and `deduction` (of a 90 degree fold). A fold takes, among the rows whose flute (the table's, else the rules' `flute`), direction and side match (a row's missing flute and `any` match everything), the one of the nearest thickness, a more specific one first. A fold closing towards the front (a negative angle) is `inner`; a reverse crease (a fold whose inside is on the sheet's back) is matched as `inner` or `outer` by its side. A table needs rows; a row with both values or neither fails the rules. No row for a fold is refused in words ("the crease table has no row for a fold of 4 mm board of flute C across the flutes with the front outside the fold").
- `{"type":"kerf_bend","slit_length":20,"gap":3,"pitch":1.5}` (optional `slit_width`, else the rules' `kerf`): a living hinge, [Kerf bends (living hinges)](../topics/sheet-process-profiles.md#kerf-bends-living-hinges).
- `{"type":"bend_table",…}` and `{"type":"equation","expression":…}`: the allowance by a table of thickness, radius and angle, or by an expression (bend tables and unfold equations, with the [sheet_bend_table](../topics/queries.md#sheet_bend_table) query).

Rule slots are `allowance.k`, `allowance.allowance`, `allowance.deduction`, `allowance.rows[i].thickness|allowance|deduction`, `allowance.slit_length|gap|pitch|slit_width` and `kerf`: ordinary parameters (K is unitless, the rest are lengths).

## A fold's own allowance

[sheet_flange](../topics/feature-definitions.md#sheet_flange), [sheet_bend](../topics/feature-definitions.md#sheet_bend) and [sheet_fold](../topics/feature-definitions.md#sheet_fold) take `allowance`, any of the [allowance methods](../topics/sheet-process-profiles.md#allowance-methods), in place of the rules' for that fold (a per-bend override, its slots under `allowance.`). A `crease_table` without rows picks the rules' rows in its own `direction` (and `flute`, when it names one):

```json
{"type":"sheet_fold","body":"F3.b0","panel":{"feature":"F3","slot":0},
 "line":{"sketch":"F4","curve":"c1"},"stationary_side":"left",
 "angle":1.5707963267948966,"allowance":{"type":"crease_table","direction":"along"}}
```

## Output layers

A profile writes each meaning on its preset's layer:

| Profile | Layers |
|---|---|
| metal | `CUT_OUTER`, `CUT_INNER`, `BEND_UP`, `BEND_DOWN` |
| board (the die line) | `CUT` (outer and inner), `CREASE`, `CREASE_REVERSE` (a reverse crease: a fold whose inside is on the sheet's back) |
| laser sheet | `CUT_OUTER`, `CUT_INNER`, `SCORE`, `ENGRAVE` |

## Kerf bends (living hinges)

```json
{"type":"sheet_fold","body":"F3.b0","panel":{"feature":"F3","slot":0},
 "line":{"sketch":"F4","curve":"c3"},"stationary_side":"left",
 "angle":1.5707963267948966,"position":"bend_line",
 "allowance":{"type":"kerf_bend","slit_length":20,"gap":3,"pitch":1.5}}
```

A kerf bend is laser sheet's one bend: a Fold (or Flange or Bend) whose allowance, its own or the rules', is `kerf_bend`. Its neutral surface lies in the middle of the thickness (K 0.5), so the strip unfolds to its mid-thickness length.

- **Radius.** At least the lattice's least, `t p / (2 w) - t / 2` (a row's slit, `w` wide, closes at most by its width, so the inside surface may shorten by at most `w / p`). A fold without a radius of its own takes the larger of the rules' radius and that least; a smaller radius of its own is refused in words ("the kerf bend's radius (5 mm) is smaller than its slit lattice bends to (6.5 mm): space the slits closer or widen them").
- **Slit width.** `w` is the lattice's `slit_width`, else the rules' `kerf`; without either the bend is refused.
- **The slits.** The bend's record carries the lattice (`lattice` of the [sheet_state](../topics/queries.md#sheet_state)'s bend), and its Flat Pattern bend ([flat_pattern](../topics/queries.md#flat_pattern)'s `bends[].slits`) has the slits in place of reliefs and its centre line: rows `pitch` apart across the developed strip (as many as fit, centred), each row's slits `slit_length` long with `gap` between them and from the strip's material ends (its chords: openings of the strip are kept), every other row shifted by half a period, pieces shorter than the gap left out. The Flat Pattern DXF and a cut sheet write the slits on the inner cut layer (`CUT_INNER`) in place of the bend line.

## Die lines

```json
{"cmd": "export_die_line","body":"F4.b0","path":"box.pdf"}
```

`export_die_line` writes a sheet's Flat Pattern as a die line: `dxf` with the layers of its profile's output preset (board: `CUT`, `CREASE`, `CREASE_REVERSE`; for cutting tables), or `pdf` (a page at 1:1 with a 10 mm margin: cuts solid, creases dashed, reverse creases chain-dotted). The format is `format`, else the path's extension; another one is refused ("…: a die line is written as DXF or PDF"; CF2 is not written). `marks` ([Marks and profile layers](../topics/sheet-process-profiles.md#marks-and-profile-layers)) are laid on the Flat Pattern's fixed panel. The answer has `path`, `format`, `body`, `process` and the DXF `layers` with their entity counts. A sheet without a valid Flat Pattern is refused with its reasons ("the sheet has no die line: …"). In the application, Export Die Line is offered for board only.

## Marks and profile layers

A cut sheet's part takes `marks` (`add_cut_sheet_parts` with the parts, `edit_cut_sheet_part` in place of the part's): `[{"sketch":"F9","kind":"engrave"}]`, `kind` `engrave` or `score`. Each sketch's curves and text outlines (construction curves left out) are laid on the part along the face it is seen along (on a Flat Pattern part, in its fixed panel's plane, mirrored for a back view) and placed with it. `export_cut_sheet` writes them on the part's profile's engrave and score layers (`ENGRAVE`, `SCORE` for laser sheet and metal; `PRINT`, `SCORE` for board) and as SVG layers. A Flat Pattern part's bend lines take its profile's bend layers (`BEND_UP` and `BEND_DOWN` for metal, `CREASE` and `CREASE_REVERSE` for board, `SCORE` for laser sheet), and a kerf bend's slits are cut on `CUT_INNER` in place of its line. A part's profile is its body's sheet rules', else its component's material's, else metal. `export_die_line` takes `marks` too.

## Kerf compensation of cut sheets

A cut sheet takes each part's kerf from the part's own Sheet Rules, or has one of its own for every part ([Kerf compensation on cut sheets](../topics/cut-sheets.md#kerf-compensation-on-cut-sheets)). `export_cut_sheet` moves each loop's path half the kerf away from the material, outer loops out and holes in, so the beam leaves each part at its size: each piece is moved along its normals, a line as a line and an arc as an arc about its centre, other curves as the lines of their points; where two lines meet the corner is mitred, a mitre longer than four times the offset bevelled; where an arc meets another piece the path turns about the corner outside it, or both end where they cross inside it. A slit no wider than the kerf is written once, as its centre line ([Kerf compensation on cut sheets](../topics/cut-sheets.md#kerf-compensation-on-cut-sheets)).

## Arcs in a Contour Flange's chain

A [sheet_contour](../topics/feature-definitions.md#sheet_contour)'s `curves` may hold a sketch arc between two of its lines: the arc is the bend at their corner. It has to be tangent to both lines at its ends, the chain running on along it, and to turn as they do (an arc at a chain's end, two arcs in a row, an arc that is not tangent or that runs the long way round are refused in words). The corner is the lines' virtual sharp and the arc is the bend's surface on the chain, so its inside radius is the arc's radius where the chain is the bend's inside (the material on the side away from the arc's centre) and the arc's radius less the thickness where the chain is its outside; with `side: center` the arc is the middle, the inside radius the arc's less half the thickness. An arc not larger than that is refused. The lines' panels are the lines as drawn; `radius` and the rules' bend radius shape only the corners where two lines meet. Panels and bends keep their slots by the lines and corners (an arc takes no slot of its own).

```json
{"type":"sheet_contour","rules":"F1","sketch":"F2","curves":["c3","c6","c8"],"width":50}
```

(`c3` a line from (0, 0) to (40, 0), `c6` a quarter arc of radius 10 about (40, 10) on to (50, 10), `c8` a line up to (50, 40): with the material on the right a bend of inside radius 10 at the corner (50, 0), panels 40 and 30.)

The Contour Flange command's *Section* takes such arcs too; on an edge ([sheet_contour_flange](../topics/feature-definitions.md#sheet_contour_flange)) the section stays lines only. The `.sldprt` import reads a base flange whose profile draws an arc between its walls as such a chain.

## Unfold and Refold of a Contour Roll, and the faces of its blank

A Contour Roll's Flat Pattern has a face for each straight and each bent region, as a flange's has, and Unfold lays the roll flat whole.

- **The blank's faces.** The developed solid of a Flat Pattern whose sheet has a Contour Roll (of its own, along a path or about an axis, or joined to a sheet's edge) has the roll's front and back faces divided at its bends' tangent lines (the limits of each arc of its section and of its path, where they lie inside the material and once each): each straight and each bent region is a face of its own (`<F>:sheet_front(0)#k`, `sheet_back`), still one blank of the same size, thickness, area and volume. The bends, their lines, the DXF and the bend table are as before.
- **Unfold with no bends** (`sheet_unfold`, `bends` empty) on a Contour Roll of its own lays the whole roll flat, as its Flat Pattern lays it: the roll's chart keeps its material coordinates (its arcs opened at their developed lengths) in the plane touching the roll where its blank starts, and the sheet records the rolled chart for the Refold (`opened_panels`). `stationary` is the roll's panel (`{"feature": <roll>, "slot": 0}`, which the `sheet_reference` query answers for the roll's front and back faces). The flat sheet then takes the other sheet metal features as any flat sheet does.
- **Bends.** An Unfold with bends on a roll opens chosen arcs of it and keeps the others rolled ([Unfold and Refold of chosen arcs of a Contour Roll](../topics/insert-sheet-parts.md#unfold-and-refold-of-chosen-arcs-of-a-contour-roll)). A roll joined to a sheet's edge is refused, as by every sheet metal feature.
- **Refold** (`sheet_refold` of that Unfold, `bends` empty) gives the rolled body back exactly as it was just before the Unfold and the rolled chart with it. The kernel's sheet construction builds no rolled chart (the roll's feature builds its body), so the sheet must not have changed while it lay flat; a cut, an extension, a flange or a move made in between is refused in words: "the contour roll was changed while it lay flat (cut, extended, given a flange or moved): Refold folds a contour roll back only as the Unfold laid it flat; make the change before the Unfold or after the Refold".

```json
[{"type":"sheet_unfold","body":"F4.b0","stationary":{"feature":"F4","slot":0},"bends":[]},
 {"type":"sheet_refold","body":"F4.b0","unfold":"F5"}]
```

## The Flat Pattern by the picked face

On the sheet of a [sheet_lofted_flange](../topics/feature-definitions.md#sheet_lofted_flange) or a [sheet_contour_roll](../topics/feature-definitions.md#sheet_contour_roll) of its own, the Flat Pattern's blank is laid in the plane of the face picked as its Fixed Face, not in the frame of the body's chart. [set_flat_pattern](../topics/commands.md#set_flat_pattern) keeps the pick in `face` (a face name, saved in the design file with the item); the Flat Pattern command's *Fixed Face* fills it from the pick of a front or back face of either body.

```json
{"command":"set_flat_pattern","body":"F5.b0","stationary":{"feature":"F5","slot":0},
 "face":"F5:lofted_front(2)"}
```

- **The point.** The face's centroid, moved onto the face (the nearest point of it), is the picked point.
- **A lofted flange.** The facet of the lofted flange holding that point (its triangle of the rulings, within twice the thickness of it) stays where it is: the blank lies in that facet's plane, its x and y axes the facet's, its normal toward the side the face was picked on. A press brake lofted flange picked on its second facet gives a blank in the second facet's plane.
- **A contour roll.** The blank lies in the plane touching the roll at the picked point: its x axis along the roll's profile there, its y axis along the roll's width, its normal the roll's at that point. A roll picked on a flat region keeps that region in place.
- **Without `face`** (older designs, or a `stationary` given alone) the blank keeps the chart's own frame as before. A face the body no longer has is left out the same way.

The blank's shape and area do not depend on the face: only its place and frame. Drawings' Flat Pattern views follow the blank's frame ([Seen From and the drawing's frame](../topics/flat-pattern.md#seen-from-and-the-drawings-frame)).

## Across Bends on a lofted flange or a contour roll

A developed [sheet_cut](../topics/feature-definitions.md#sheet_cut) on a lofted flange's sheet or on a contour roll's sheet (a roll of its own about an axis) takes `open_bends`: the folds of the lofted flange or the arcs of the roll's profile the cut crosses, numbered as the Flat Pattern numbers its bends (`{feature, slot}`: the lofted flange's k-th fold line, the roll's k-th arc). A pick of a fold's or an arc's face gives the bend ([sheet_reference](../topics/queries.md#sheet_reference) answers `fold`).

```json
{"type":"sheet_cut","body":"F5.b0","stationary":{"feature":"F5","slot":0},
 "open_bends":[{"feature":"F5","slot":0}],
 "profiles":[{"sketch":"F7","region":"r{c1}"}]}
```

- **The profile.** The sketch lies on a flat facet of the lofted flange (its front or back plane), or on a flat or curved region of the roll as for a cut within one region. Its profile is laid into the body's chart (by the facet's map, or the region's) and carried on across the listed folds or arcs in the developed blank: lengths along the sheet are the profile's.
- **The cut.** Each segment of the profile is followed on the sheet by its points on the front and the back (and a little past each), joined into the cut's walls; the walls stand square to the sheet in every region they cross, a fold or an arc included. The body is the part the cut leaves on the stationary side; the sheet is re-derived from it as for any cut, the walls met on the front laid into the blank, so the Flat Pattern shows the profile as drawn.
- **Refusals.** A cut that runs across a fold or an arc not listed: `the cut runs across a fold of the lofted flange that Across Bends does not list: add that bend, or keep the cut within the facet its sketch lies on` (for a roll, `… an arc of the contour roll's profile …`). A listed bend that is none, or one of another feature: `a bend listed in Across Bends is not a fold of the lofted flange: …` / `… is not an arc of the contour roll's profile: …`. A roll along a path (`a sheet cut on a contour roll along a path does not cross the arcs of its profile: …`) and a roll joined to a sheet (`… does not cross the arcs of its profile or the bend to the sheet: …`) refuse `open_bends`. A cut that adds material, parts the sheet or takes it all is refused in words as within one region.

## Corner Round and Corner Chamfer on a lofted flange or a contour roll

[sheet_corner_round](../topics/feature-definitions.md#sheet_corner_round) and [sheet_corner_chamfer](../topics/feature-definitions.md#sheet_corner_chamfer) take the free corners of a lofted flange's blank and of a contour roll's blank (a roll of its own or one joined to a sheet): the corners are picked on the body as on any sheet, their sides the outline curves of the body's chart.

- The corner's edge through the thickness (from the corner's point on the front to its point on the back, within 0.01 mm) is rounded or bevelled on the body by the round's radius or the chamfer's distances (or distance and angle, from the incoming side), so the trimmed corner stands square through the thickness.
- The sheet is then re-derived from the body as for a cut: the blank loses the rounded or bevelled corner by the chart's map, and the Flat Pattern shows it.
- A corner with no straight edge through the thickness is refused: `the corner has no straight edge through the sheet's thickness: a corner of a lofted flange or a contour roll is rounded or bevelled where its sides meet square to the sheet`. A size the corner's sides cannot hold is refused in words as on other sheets.

## A contour roll joined to a sheet: its cuts

A contour roll joined to a sheet's edge (`body` on [sheet_contour_roll](../topics/feature-definitions.md#sheet_contour_roll)) keeps one sheet with the roll's rolled chart and the sheet's flat panels. Sheet Cut, Corner Round, Corner Chamfer and the holes and cuts of ordinary features through the thickness (Hole, a cutting Extrude) take both together:

- A developed `sheet_cut`'s `stationary` is the roll's panel or a flat panel of the sheet; each profile's sketch lies on a flat or curved region of the roll, or on the front or back plane of a flat face of the sheet. The profiles of one cut may lie on both.
- The body is the cut's result. The sheet is re-derived from it with every chart at once: the walls met on the roll's front are laid into the roll's blank by its map, those on a flat face into that panel; the bend between them is kept. The walls must stand square to the sheet on each (`… a contour roll joined to a sheet …` / `… a flat face of the sheet the contour roll joins …` in the refusals of slanted cuts, of cuts that add material, part the sheet or take it all).
- `open_bends` is refused (`a sheet cut on a contour roll joined to a sheet does not cross the arcs of its profile or the bend to the sheet: draw each cut within one region of the roll, or on a flat face of the sheet`).
- Other sheet metal features refuse the joined sheet in words, naming what it takes (`a contour roll joined to a sheet's edge takes Sheet Cut, Corner Round and Corner Chamfer, and holes and cuts through its thickness made by other features, on the roll and on the sheet's flat faces; other sheet metal features do not take it yet: edit the contour roll itself`).

## sheet_bump_bend

Bump Bending makes a smooth turn on a press brake as a series of small bends (hits), every bend line straight and parallel across the whole width of one continuous sheet. The designer gives the turn wanted; MitCad works out the number of hits, each hit's angle, the bend lines' places and spacing, the flats between them and the developed lengths. The target is one of two sources, kept as a live reference (an edit of it rebuilds the hits):

- **An existing bend** (`body`, `bend`): the bend is replaced in its sheet. Its strip and seams go; the two walls beside it stay on their lines and run on to the first and the last hit; the hits and the flats between them are the feature's bends `0..n` and panels `1..n`. The bend must lie between two flat walls, be closed (not unfolded at that point), uninterrupted by holes across its lines, not a kerf bend and turn less than 180 degrees.
- **A sketched profile** (`rules`, `sketch`, `curves`, `width`, `side`, `reverse`, as a standalone [sheet_contour](../topics/feature-definitions.md#sheet_contour)'s): lines joined end to end, and between two of them a curve tangent to both: an arc, or another open curve that turns one way (an elliptical arc, a spline). The result is a new sheet body (`b0`) whose every such curve is a series of hits; a corner where two lines meet stays a single bend of the rules' radius.

```json
{"type":"sheet_bump_bend","body":"F3.b0","bend":{"feature":"F4","slot":0},
 "tooling_radius":2,"count":9}
{"type":"sheet_bump_bend","rules":"F1","sketch":"F6","curves":["c3","c6","c8"],
 "width":800,"tooling_radius":2,"max_angle":"10 deg"}
```

| Field | Meaning |
|---|---|
| `body`, `bend` | An existing bend's sheet body and the bend (`{feature, slot}`). |
| `rules`, `sketch`, `curves`, `width`, `side`, `reverse` | A profile's rules, sketch, curves (in the order the chain runs: the first runs away from the second), the sheet's extent along the sketch normal, the material's side (`right`, default; `left`; `center`) and the width against the normal. |
| `tooling_radius` | **Tooling Radius**: every hit's inside radius; none: the rules' bend radius. |
| `min_radius` | **Minimum Inside Radius**: the smallest the tooling makes; a Tooling Radius below it is refused. |
| `count` | Manual: the **Number of Bends** of each turn, a whole number from 1 to 1000; none: Automatic. |
| `max_angle` | Automatic: the **Maximum Angle per Bend**, above 0 and below 180 degrees. |
| `deviation` | **Maximum Deviation** of the formed inside profile from the target's, mm; none: 0.5. |
| `compare` | Keeps the target's and the formed inside sections as two polylines (the [feature_inputs](../topics/feature-inputs.md) query's `edges`), shown while the feature is selected or hovered on the timeline. Off by default. |

The target's inside radius `R`, total angle `A` and thickness come from the source and the rules: the bend's radius and angle, or the profile's curve, whose inside is the curve itself where the material lies away from its centre, the curve less the thickness where the material lies on the centre's side, less half the thickness for `center`. The flats are fitted tangent to the target's inside, the two end walls kept on their lines, and each corner where two flats meet is rounded at the Tooling Radius `r`. A turn of `n` hits turns `A / n` at each, the sign kept. For a circular target the flats are tangent at equal steps:

- the formed inside lies farthest from the target at the middle of each rounded corner, `(R - r) (sec(A / 2n) - 1)`;
- every flat between two hits is `2 (R - r) tan(A / 2n)` long on the inside, and each wall runs on `(R - r) tan(A / 2n)` past where the target's turn began;
- each hit's allowance follows from its angle, radius and the thickness by the rules' allowance method (with a K-factor `(A / n)(r + K t)`), so the developed pitch of the bend lines is a flat plus an allowance.

Along another curve the flats are tangent where the curve's tangent has turned by those equal steps; the deviation is then measured between the formed inside polyline and the curve's inside, both ways, and a turn takes at most 200 hits.

**Automatic** (no `count`) takes the fewest hits that the Maximum Angle per Bend allows whose deviation stays within the Maximum Deviation (up to 1000 hits). **Manual** takes the count and builds it even where it leaves more than the deviation: a warning then says how far. Either way the feature's information says what was made: `8 bends of 11.25° each, 19.3043 mm flats between them; the formed inside profile lies within 0.474 mm of the desired one`. The reported case: a 90 degree turn of 100 mm inside radius with a 2 mm tool leaves 0.620 mm with seven hits and 0.474 mm with eight, so Automatic makes eight hits of 11.25°, nine with a 10° cap; nine hits (Manual) at K 0.44 and 2 mm thickness have flats of 2 x 98 x tan 5° = 17.1478 mm, allowances of (π/18)(2 + 0.88) = 0.5027 mm and a developed pitch of 17.6504 mm.

Each hit is an ordinary bend of the sheet: [Flat Pattern](../topics/flat-pattern.md), [Bend Order](../topics/flat-pattern.md#bend-order), the [bend table](../topics/flat-pattern.md#bend-table-export), a drawing's bend notes and the [DXF export](../topics/flat-pattern.md#dxf-export) list every hit, and the target's own bend is gone from the sheet.

Refused in words, the source left as it was: a Tooling Radius below the Minimum Inside Radius or not smaller than the target's inside radius (the flats would be shorter than the setbacks), flats or walls not longer than their bends' setbacks (a curve tighter in places than the Tooling Radius), no count of hits within the Maximum Deviation, a turn of 180 degrees or more, a curve that is not tangent to its lines, turns back, or ends the profile, two curves in a row, curves not joined as one chain, a closed curve, a profile without a curve, and values out of range (checked when the command is given).
