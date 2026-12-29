# `mortise_tenon`

A `mortise_tenon` feature grows a tenon out of a planar end face of one body and cuts its mortise into another body where the tenon reaches.

A feature definition of type `mortise_tenon` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Mortise and Tenon](../topics/mortise-and-tenon.md).

## Fields

The section below describes its fields.

## Example

```json
{"type": "mortise_tenon", "body": "F1.b0", "face": "F1:side1", "mortise_body": "F2.b0",
 "width": 40, "thickness": 8, "length": 25, "offset_width": 5, "offset_thickness": -2,
 "turned": true, "clearance": 0.1, "corners": "rounded", "tool_diameter": 6}
{"type": "mortise_tenon", "body": "F4.b0", "face": "F4:side1", "mortise_body": "F5.b0",
 "width": 40, "thickness": 8, "through": true}
{"type": "mortise_tenon", "body": "F7.b0", "face": "F7:side1", "mortise_body": "F8.b0",
 "width": 10, "thickness": 8, "length": 25, "count": 3, "start_offset": 5, "end_offset": 5}
```

## In the reference

A `mortise_tenon` feature grows a tenon out of a planar end face of one body and cuts its mortise into another body where the tenon reaches. The application's command is Mortise and Tenon in SOLID > MODIFY (app/COMMANDS.md).

```json
{"type": "mortise_tenon", "body": "F1.b0", "face": "F1:side1", "mortise_body": "F2.b0",
 "width": 40, "thickness": 8, "length": 25, "offset_width": 5, "offset_thickness": -2,
 "turned": true, "clearance": 0.1, "corners": "rounded", "tool_diameter": 6}
{"type": "mortise_tenon", "body": "F4.b0", "face": "F4:side1", "mortise_body": "F5.b0",
 "width": 40, "thickness": 8, "through": true}
{"type": "mortise_tenon", "body": "F7.b0", "face": "F7:side1", "mortise_body": "F8.b0",
 "width": 10, "thickness": 8, "length": 25, "count": 3, "start_offset": 5, "end_offset": 5}
```

- **The tenon** is a rectangle `width` x `thickness` on `face` (planar) of `body`, grown `length` along the face's outward normal; with `through` (and no `length`) up to where the mortise body's material ends last along the line out of the tenon's middle: flush with the mortise body's far face. Its width runs along the face's longest straight edge (across the normal; the face's normal × X, or × Y for a normal near X, when the face has no straight edge), turned to point along its largest component's positive direction; with `turned` the width runs across that edge. The thickness runs along normal × width.
- **Its place:** the middle of the face's extent along those two axes (the face's edges projected on them), moved by `offset_width` and `offset_thickness` (default 0: centred). What the face leaves round the tenon are the shoulders.
- **The mortise** is the tenon grown by `clearance` (default 0.1 mm) on every side and past the tenon's tip: `width + 2 clearance` x `thickness + 2 clearance`, `length + clearance` deep from the end face's plane (a through mortise runs on 1 mm past the mortise body, so that its end lies on none of the body's faces). Its volume in the body is therefore the tenon's plus the clearance's.
- **Corners:** `square` (default) or `rounded`: the mortise's corners round by `tool_diameter` / 2, as the cutter leaves them, and the tenon's four edges along its length round by that radius less the clearance (square when the clearance is as large), so that the mortise is the tenon grown by the clearance there too. `cutter` is the tool the diameter was taken from, for the panel only ([a feature's cutter](../topics/cnc-library-items-and-their-places.md#a-features-cutter)).

The tenon starts a little inside its body (5 % of its length, 0.001 to 0.5 mm) and joins it; the mortise cuts the other body (a piece a mortise splits off becomes a body of the feature, as a cut's pieces do). Both bodies keep their ids and names; the input shapes are not modified, and an edit of any value builds both again. The feature's tool (for previews) is the mortise.

**Several tenons**: `count` (unitless, a whole number from 1 to 100; default 1) tenons, each with its mortise, in the one feature. They are spaced evenly along the face's long direction (its longest straight edge as above, pointing along its largest component's positive direction, whether or not `turned`): the first tenon's side lies `start_offset` from the face's end where that direction starts, the last one's `end_offset` from the other end (both default 0, not negative), with the same gap between each two. Width, thickness, length (or `through`), clearance and corners apply to every tenon; the offset along the long direction (`offset_width`, or `offset_thickness` when `turned`) is not used then, the other one moves them all. At a count of 1 the start and end offsets are not used, and a definition without `count` is the single tenon. Through tenons each run to where the mortise body ends along their own middle; tenons one after another of one length are extruded together (one extrusion of their regions), and the extrusions of several lengths make one compound tool. The feature's tool is the mortises.

Face names: the tenon's sides `side(c1)` … `side(c4)` counter-clockwise from the side along the width at -thickness / 2 (rounded: the lines `c1`, `c3`, `c5`, `c7` and the rounds `c2`, `c4`, `c6`, `c8`), its tip `end(…)`; the mortise's walls `side(c11)` … `side(c14)` (`c11` … `c18`) in the same order and its bottom `end(…)`. Of several tenons, tenon `k` (from 0, the first at the start) has the same names with the curve numbers raised by `20 k`: the second tenon `side(c21)` …, its mortise `side(c31)` ….

Refused when the feature is added: the same body for both, a size not above 0, a negative clearance, a blind tenon without `length`, rounded corners without `tool_diameter` or with a tool not narrower than the mortise (`the tool diameter (9 mm) must be smaller than the mortise's thickness (8.2 mm)`). Refused when it is built, with the reason in the timeline: an end face that is not planar, a tenon larger than the end face (`the tenon (70 × 8 mm) is larger than the end face (60 × 20 mm)`), one an offset takes past the face's edge (`… (shoulders 25, -5, 6, 6 mm)`), and a tenon that does not reach the mortise body (`the tenon does not reach body F12.b0`: the blind mortise cuts nothing of it, or nothing of a through tenon's mortise body lies ahead of the tenon's middle). Of several tenons: a count that is not a whole number from 1 to 100 or a negative start or end offset when the feature is added (`the count of tenons must be a whole number from 1 to 100, got 2.5: use floor(…) or round(…) for a whole number`, `the start offset must not be negative, got -1`); when it is built, offsets that leave less than a tenon (`the start and end offsets (30 and 25 mm) leave less than a tenon's 10 mm of the end face (60 mm)`), tenons that overlap or touch (`the 3 tenons overlap: 20 mm along the face each, their middles 15 mm apart`) and mortises that would (`the mortises of the 3 tenons overlap: 20.1 mm along the face each with the clearance, their middles 20.05 mm apart`).

Uses only the existing `Kernel` methods (`face_plane`, `curves_of`, `extrude_feature`, `boolean`, and `bounding_box` with `segment_crossings` for a through tenon).
