# `sheet_contour_roll`

A rolled sheet made by turning an open profile about an axis (Sheet Parts › Create › Contour Roll): a cylinder or cone segment, a ring with a flared or flanged edge.

A feature definition of type `sheet_contour_roll` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Contour Roll](../topics/contour-roll.md).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `curves` |  |  |  |  | lines and arcs of `sketch` joined end to end, in the order the profile runs (the first runs away from the second). |
| `axis` |  |  |  |  | a line of the same sketch, not one of `curves`. |
| `angle` | value | mm | `the rules' thickness` | no | the rolled angle, more than 0 and at most a full turn. |
| `unroll` | value | mm |  | no | how the length along the roll is laid flat; the blank's length is the turned angle times the neutral radius of the method: `k_factor` (default): the mean distance from the axis of the profile's… |

Lengths are in mm and angles in radians; every length, angle, count and factor is a value (a number or an expression). A blank Required means the reference does not say; `type` is always required.

## Example

```json
{"type": "sheet_contour_roll", "rules": "F1", "sketch": "F2", "curves": ["c6", "c9"],
 "axis": "c3", "angle": "90 deg"}
{"type": "sheet_contour_roll", "rules": "F1", "sketch": "F2", "curves": ["c6"],
 "axis": "c3", "angle": "360 deg", "gap": 1, "side": "left", "reverse": true,
 "unroll": "developed_length", "developed_length": 300}
```

## In the reference

```json
{"type": "sheet_contour_roll", "rules": "F1", "sketch": "F2", "curves": ["c6", "c9"],
 "axis": "c3", "angle": "90 deg"}
{"type": "sheet_contour_roll", "rules": "F1", "sketch": "F2", "curves": ["c6"],
 "axis": "c3", "angle": "360 deg", "gap": 1, "side": "left", "reverse": true,
 "unroll": "developed_length", "developed_length": 300}
```

A rolled sheet made by turning an open profile about an axis (Sheet Parts › Create › Contour Roll): a cylinder or cone segment, a ring with a flared or flanged edge. A new sheet body `<feature>.b0` of the rules `rules` (a `sheet_rules` feature, or its definition inline as for `sheet_face`, made in the same undo step).

- `curves`: lines and arcs of `sketch` joined end to end, in the order the profile runs (the first runs away from the second). They are the sheet's surface on the rules' reference side, as a `sheet_contour`'s chain is; the material lies the rules' thickness to the right of the profile seen from the sketch's front (`side: "left"`: to its left). A corner between two lines is the virtual sharp of a bend of the rules' bend radius (`radius`: the bends' inside radius), the lines set back from it as a Contour Flange's are; arcs are taken as drawn and must run on tangent to the curves beside them (`the profile turns a corner beside an arc: …`). An arc whose inside radius would be 0 or less is refused (`an arc of the profile is tighter than the sheet's thickness: …`).
- `axis`: a line of the same sketch, not one of `curves`. The profile and its thickness lie on one side of it (`the sheet would reach the axis: …`).
- `angle`: the rolled angle, more than 0 and at most a full turn. The roll starts in the sketch's plane and turns towards the sketch's front (`reverse`: its back). A full turn opens at the sketch's plane by the seam's `gap` (mm, measured at the neutral radius; default the rules' thickness); `gap` on a smaller angle is refused (`a seam gap is for a full turn: …`).
- `unroll`: how the length along the roll is laid flat; the blank's length is the turned angle times the neutral radius of the method: `k_factor` (default): the mean distance from the axis of the profile's neutral line, which lies the rules' K-factor through the sheet from the side facing the axis on lines and from the inside of each arc on arcs (for one line along the axis exactly the K-factor's neutral radius of the roll); `developed_length` with `developed_length` (mm): the blank's length given (the radius it implies; for a full turn `(developed_length + gap) / 2π`); `neutral_radius` with `neutral_radius` (mm). The method's value is required with it and refused with another method. Rules with measured fold allowances (not a K-factor) are refused, as for a curved Convert to Sheet Metal.

The body is the section (the profile, its offset by the thickness and its two ends) turned by the kernel's revolve; its faces are named as a revolve's (`<feature>:side(c…)`, `start(…)`, `end(…)`; the section's curves are numbered from `c1` along the front, the end, the back and the start). The sheet has one panel (slot 0) whose chart is the rolled blank: chart x along the roll (the angle turned times the neutral radius), chart y across it along the profile developed (lines at their length, arcs at the K-factor from their inside). Its embedding is `{"type": "rolled", "centre", "axis", "radial_start", "angular_direction", "angle_extent", "neutral_radius", "pieces", "material_left", "k_factor"}` (`pieces`: the profile on the front in the half-plane coordinates `[r, h]`, each with its chart y `from` and `to`, an arc with its `centre` and `sweep`). The chart's curves are `g50` (along the profile's start), `g51` (the roll's end), `g52` (along the profile's end) and `g53` (the roll's start). The feature informs `rolled at a neutral radius of R mm: the blank is L mm long and W mm wide`.

The Flat Pattern (`set_flat_pattern`, `flat_pattern`, `export_flat_pattern_dxf`) is the blank, each arc a bend line across it (`bends`: its inside radius, its angle, positive when its inside is the back, the allowance its developed width, its centre line and tangent lines from the roll's start to its end). Other sheet metal features, and the sheet's re-derivation after an ordinary feature changes the body, refuse it in words (`a contour roll's sheet is changed by editing the contour roll: other features do not take it as sheet metal yet`).
