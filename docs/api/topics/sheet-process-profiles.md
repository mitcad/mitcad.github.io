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
| `kerf` | mm, at least 0, default 0: the width the cutting beam takes away. Cut sheets compensate for it ([Kerf compensation of cut sheets](../topics/sheet-process-profiles.md#kerf-compensation-of-cut-sheets)), and a kerf bend's slits take it as their width when the lattice gives none. |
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

`add_cut_sheet` and `edit_cut_sheet` take `kerf` (mm, 0 to 10; 0 or left out: none); the `drawing` query of a cut sheet gives it. `export_cut_sheet` moves each loop's path half the kerf away from the material, outer loops out and holes in, so the beam leaves each part at its size: each piece is moved along its normals, a line as a line and an arc as an arc about its centre, other curves as the lines of their points; where two lines meet the corner is mitred, a mitre longer than four times the offset bevelled; where an arc meets another piece the path turns about the corner outside it, or both end where they cross inside it.

## Arcs in a Contour Flange's chain

A [sheet_contour](../topics/feature-definitions.md#sheet_contour)'s `curves` may hold a sketch arc between two of its lines: the arc is the bend at their corner. It has to be tangent to both lines at its ends, the chain running on along it, and to turn as they do (an arc at a chain's end, two arcs in a row, an arc that is not tangent or that runs the long way round are refused in words). The corner is the lines' virtual sharp and the arc is the bend's surface on the chain, so its inside radius is the arc's radius where the chain is the bend's inside (the material on the side away from the arc's centre) and the arc's radius less the thickness where the chain is its outside; with `side: center` the arc is the middle, the inside radius the arc's less half the thickness. An arc not larger than that is refused. The lines' panels are the lines as drawn; `radius` and the rules' bend radius shape only the corners where two lines meet. Panels and bends keep their slots by the lines and corners (an arc takes no slot of its own).

```json
{"type":"sheet_contour","rules":"F1","sketch":"F2","curves":["c3","c6","c8"],"width":50}
```

(`c3` a line from (0, 0) to (40, 0), `c6` a quarter arc of radius 10 about (40, 10) on to (50, 10), `c8` a line up to (50, 40): with the material on the right a bend of inside radius 10 at the corner (50, 0), panels 40 and 30.)

The Contour Flange command's *Section* takes such arcs too; on an edge ([sheet_contour_flange](../topics/feature-definitions.md#sheet_contour_flange)) the section stays lines only. The `.sldprt` import reads a base flange whose profile draws an arc between its walls as such a chain.
