# `sheet_contour_roll`

Contour Roll (Sheet Parts › Create › Contour Roll): a rolled sheet made by turning an open profile about an axis, or carrying it along a path: a cylinder or cone segment, a ring with a flared or…

A feature definition of type `sheet_contour_roll` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › sheet_contour_roll](../topics/feature-definitions.md#sheet_contour_roll).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `curves` |  |  |  |  | lines and arcs of `sketch` joined end to end, in the order the profile runs (the first runs away from the second; a single one runs from its start), each picked once. |
| `axis` |  |  |  |  | a line of the same sketch, not one of `curves`. |
| `angle` | value | mm or rad | `the rules' thickness` | no | the rolled angle, more than 0 and at most a full turn (an angle within 1e-9 rad of a full turn is a full turn). |
| `axis`, `angle` |  |  |  |  | , or `path` (below): one of the two is required (`a contour roll turns about an axis or runs along a path, not both`, `… needs an axis line to turn about, or a path to run along`). |
| `unroll` |  |  |  |  | how the length along the roll is laid flat; the blank's length is the turned angle times the neutral radius of the method. |

Lengths are in mm and angles in radians; every length, angle, count and factor is a value (a number or an expression). A blank Required means the reference does not say; `type` is always required.

## Example

```json
{"type": "sheet_contour_roll", "rules": "F1", "sketch": "F2", "curves": ["c6", "c9"],
 "axis": "c3", "angle": "90 deg"}
{"type": "sheet_contour_roll", "rules": "F1", "sketch": "F2", "curves": ["c6"],
 "axis": "c3", "angle": "360 deg", "gap": 1, "side": "left", "reverse": true,
 "unroll": "developed_length", "developed_length": 300}
{"type": "sheet_contour_roll", "rules": "F1", "sketch": "F2", "curves": ["c6"],
 "axis": "c3", "angle": "90 deg", "unroll": "section_k_factor"}
```

## In the reference

Contour Roll (Sheet Parts › Create › Contour Roll): a rolled sheet made by turning an open profile about an axis, or carrying it along a path: a cylinder or cone segment, a ring with a flared or flanged edge, a bent section (a U or L channel) rolled along a larger curve. A new sheet body `<feature>.b0` of the rules `rules` (a `sheet_rules` feature, or its definition inline as for [sheet_face](../topics/feature-definitions.md#sheet_face), made in the same undo step), or, with `body`, part of an existing sheet (below).

```json
{"type": "sheet_contour_roll", "rules": "F1", "sketch": "F2", "curves": ["c6", "c9"],
 "axis": "c3", "angle": "90 deg"}
{"type": "sheet_contour_roll", "rules": "F1", "sketch": "F2", "curves": ["c6"],
 "axis": "c3", "angle": "360 deg", "gap": 1, "side": "left", "reverse": true,
 "unroll": "developed_length", "developed_length": 300}
{"type": "sheet_contour_roll", "rules": "F1", "sketch": "F2", "curves": ["c6"],
 "axis": "c3", "angle": "90 deg", "unroll": "section_k_factor"}
```

- `curves`: lines and arcs of `sketch` joined end to end, in the order the profile runs (the first runs away from the second; a single one runs from its start), each picked once. They are the sheet's surface on the rules' reference side, as a `sheet_contour`'s chain is; the material lies the rules' thickness to the right of the profile seen from the sketch's front (`side: "left"`: to its left; `center` is refused: `a contour roll's material lies on one side of its profile, right or left`). A corner between two lines is the virtual sharp of a bend of the rules' bend radius (`radius`: the bends' inside radius), the lines set back from it as a Contour Flange's are; arcs are taken as drawn and must run on tangent to the curves beside them (`the profile turns a corner beside an arc: …`). An arc whose inside radius would be 0 or less is refused (`an arc of the profile is tighter than the sheet's thickness: …`).
- `axis`: a line of the same sketch, not one of `curves`. The profile and its thickness lie on one side of it (`the sheet would reach the axis: …`).
- `angle`: the rolled angle, more than 0 and at most a full turn (an angle within 1e-9 rad of a full turn is a full turn). The roll starts in the sketch's plane and turns towards the sketch's front (`reverse`: its back). A full turn opens at the sketch's plane by the seam's `gap` (mm, measured at the neutral radius; default the rules' thickness); `gap` on a smaller angle is refused (`a seam gap is for a full turn: …`).
- `axis` and `angle`, or `path` (below): one of the two is required (`a contour roll turns about an axis or runs along a path, not both`, `… needs an axis line to turn about, or a path to run along`).
- `unroll`: how the length along the roll is laid flat; the blank's length is the turned angle times the neutral radius of the method. The method's value is required with it and refused with another method:
  - `k_factor` (default): the mean distance from the axis of the profile's neutral line, which lies the rules' K-factor through the sheet from the side facing the axis on lines and from the inside of each arc on arcs (for one line along the axis exactly the K-factor's neutral radius of the roll);
  - `developed_length` with `developed_length` (mm): the blank's length given (the radius it implies; for a full turn `(developed_length + gap) / 2π`);
  - `neutral_radius` with `neutral_radius` (mm);
  - `section_k_factor` with `section_k_factor` (0 to 1, default 0.85, the middle of 0.80 to 0.95 where a roll-formed U or L section's neutral axis typically lies): each roll's neutral radius is `Rin + K (Rout - Rin)`, `Rin` and `Rout` the least and greatest distance of the section, its thickness included, from the roll's axis. A neutral radius outside the section is given by `neutral_radius` or `developed_length` about an axis. Rules with measured fold allowances (not a K-factor) are refused, as for a curved Convert to Sheet Metal ([sheet_convert](../topics/feature-definitions.md#sheet_convert)).

The body is the section (the profile, its offset by the thickness and its two ends) turned by the kernel's revolve; its faces are named as a revolve's (`<feature>:side(c…)`, `start(…)`, `end(…)`; the section's curves are numbered from `c1` along the front, the end, the back and the start). The sheet has one panel (slot 0) whose chart is the rolled blank: chart x along the roll (the angle turned times the neutral radius), chart y across it along the profile developed (lines at their length, arcs at the K-factor from their inside). Its embedding is `{"type": "rolled", "centre", "axis", "radial_start", "angular_direction", "angle_extent", "neutral_radius", "pieces", "material_left", "k_factor"}` (`pieces`: the profile on the front in the half-plane coordinates `[r, h]`, each with its chart y `from` and `to`, an arc with its `centre` and `sweep`). The chart's curves are `g50` (along the profile's start), `g51` (the roll's end), `g52` (along the profile's end) and `g53` (the roll's start). The feature informs `rolled at a neutral radius of R mm: the blank is L mm long and W mm wide`.

The Flat Pattern ([set_flat_pattern](../topics/commands.md#set_flat_pattern), [flat_pattern](../topics/queries.md#flat_pattern), `export_flat_pattern_dxf`) is the blank, each arc a bend line across it (`bends`: its inside radius, its angle, positive when its inside is the back, the allowance its developed width, its centre line and tangent lines from the roll's start to its end). A contour roll of its own takes [sheet_cut](../topics/feature-definitions.md#sheet_cut) and the holes and cuts of ordinary features through its thickness, laid into its blank ("Sheet Cut: on a contour roll's sheet"). Other sheet metal features refuse its sheet in words (`a contour roll's sheet takes Sheet Cut, and holes and cuts through its thickness made by other features; other sheet metal features do not take it yet: edit the contour roll itself`); a roll joined to a sheet's edge takes Sheet Cut, Corner Round, Corner Chamfer and the holes and cuts of ordinary features on the roll and on the sheet's flat faces together, and refuses the others the same way ([A contour roll joined to a sheet: its cuts](../topics/sheet-process-profiles.md#a-contour-roll-joined-to-a-sheet-its-cuts)). Its front and back faces stand for its panel in picks ([sheet_reference](../topics/queries.md#sheet_reference)).

#### Contour Roll: along a path

```json
{"type": "sheet_contour_roll", "rules": "F1", "sketch": "F2", "curves": ["c5", "c6", "c7"],
 "path": {"sketch": "F3", "curves": ["c3", "c6", "c8"]},
 "unroll": "section_k_factor", "section_k_factor": 0.85}
```

- `path`: `{"sketch", "curves"}`, lines and arcs of a planar sketch other than the profile's, joined end to end in the order picked (the first runs away from the second), in place of `axis` and `angle`. One end of the path lies in the profile's sketch plane and the path starts there (picked from the other end, it is turned round); it leaves the plane square to it (`the path does not start on the profile's plane: …`, `the path does not leave the profile's plane square to it: …`). The arcs run on tangent to the curves beside them: a sharp corner is refused naming it (`the path turns a sharp corner where its curves 1 and 2 meet: …`). Each line is a straight run of the section at the line's length; each arc rolls the section about the arc's centre (the axis square to the path's plane) by the arc's angle; the section must stay clear of each arc's centre (`the section reaches the centre of an arc of the path: …`). `side` (Flip Side) and `radius` (the section's bends) work as about an axis; `reverse` has no effect; `angle`, `gap` and `body` are refused with a path (a roll along a path is a sheet of its own).
- `unroll` along a path applies to every arc, each about its own centre: `k_factor` (each arc's mean distance of the profile's neutral line from its axis), `section_k_factor`, `developed_length` (the whole blank's length: the lines keep theirs and the arcs share the rest at one section K-factor; refused for a path without arcs). `neutral_radius` is refused along a path (`… each arc of a path has its own radius`).

The body is the kernel's sweep of the section (numbered as about an axis) along the path with a constant binormal, the path sketch's normal: its faces are named as a sweep's (`side(c…)#k` per piece of the path, `start(…)`, `end(…)`). The sheet has one panel whose chart is the blank: chart y across the profile developed as about an axis, chart x along the path (each line its length, each arc its angle times its neutral radius). The embedding is `rolled` with `path` (each run `from`, `to`, and for an arc its `turn`, positive to the path's left, `radius`, `neutral_radius`, `inside`, `outside`); `centre` is the path's start, `axis` the path sketch's normal, `radial_start` the path's left there and `angular_direction` its start direction; the pieces are in the coordinates `[a, b]` along those two; `neutral_radius` is 0 and `angle_extent` the arcs' turns added up. The feature informs `the blank is L mm long and W mm wide: the path's arcs rolled at neutral radii of R1 mm, R2 mm`.

The Flat Pattern, `export_flat_pattern_dxf` and a drawing's flat pattern view show the blank, the profile's arcs as bend lines along it as about an axis, and each arc of the path as a bend line across it from the blank's one edge to the other (`bends`: its inside radius `Rin`, its angle, positive when its inside is the back, its K-factor `(neutral - Rin) / (Rout - Rin)`, its allowance the arc's length on the blank, the tangent lines at its start and end, the centre line between them).

#### Contour Roll: joined to a sheet's edge

```json
{"type": "sheet_contour_roll", "rules": "F1", "sketch": "F5", "curves": ["c6"],
 "axis": "c3", "angle": "90 deg", "body": "F3.b0"}
```

With `body`, the roll joins that sheet body instead of making a new one: the sheet keeps its identifier and becomes one body with the roll. The Contour Roll panel asks [contour_roll_join](../topics/queries.md#contour_roll_join) for the sheet when the profile is picked.

- **Profile.** `curves` is one sketch line along a free straight edge of a flat face of the sheet: on the edge's end face (its two ends within the thickness, at one depth) from one end of the edge to the other. Anything else is refused in words: `a contour roll joined to a sheet has a profile of one line, along the sheet's edge`, `the profile does not lie along a free straight edge of the sheet: …`, `the profile runs along part of the sheet's edge only: …`.
- **Rules.** `rules` must be the sheet's (`the sheet the contour roll joins is of another thickness than the roll's rules: …`, or `the contour roll's rules are not those of the sheet it joins: …`).
- **The join.** The roll leaves the edge along the sketch's normal (`reverse`: against it), as a roll of a new body does. Where that turns the face's outward direction (a sketch at an angle to the face), a bend of the rules' bend radius (`radius`: its inside radius) starts at the edge, the face keeping all its material (as Flange's position `edge`); the roll keeps the shape it is drawn with but is moved across the edge so that it starts on the bend's far tangent line. Where the roll runs on in the face's direction (a sketch at right angles to the face, turning away from it), there is no bend: the roll starts on the edge itself, a plain seam. The roll's material must carry on the face's (its front the face's front): else `the roll does not carry on the sheet's material from its edge: its material lies on the other side of the profile; flip the roll's side, or reverse it`. A full turn is refused (`a contour roll joined to a sheet turns less than a full turn: …`), as is a roll that runs into the sheet (`the roll runs into the sheet it joins: …`).
- **The sheet.** The state gains the bend (`<feature>` slot 0, a cylinder chart, its tangent lines seamed to the edge and to the roll) and the roll's rolled chart (panel `<feature>` slot 0, as a new body's), its start `g53` seamed to the bend or to the edge. The body is the sheet with the bend, built by the sheet construction, joined with the revolved roll.
- **Flat Pattern.** Laid flat from a flat face of the sheet (the default fixed face, the sheet's first): the bends developed as for any sheet, the roll's blank (its length along the roll at the unroll method's neutral radius, its width the profile's) laid in the plane where the roll starts, so the blank is one piece: for a plate with a roll joined by a bend, the plate's length, the bend's allowance and the roll's developed length. The bend is a bend line of the pattern; the DXF is written as for any sheet. The roll's panel as the fixed face is refused (`a curved panel is developed only as a sheet of its own`).
- **Later features.** Sheet Cut, Corner Round, Corner Chamfer and the holes and cuts of ordinary features take the roll and the sheet's flat faces together ([A contour roll joined to a sheet: its cuts](../topics/sheet-process-profiles.md#a-contour-roll-joined-to-a-sheet-its-cuts)); other sheet metal features refuse the joined sheet in words, and it is changed by editing the roll.
