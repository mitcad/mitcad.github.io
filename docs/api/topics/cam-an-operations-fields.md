# CAM: an operation's fields

The fields of `cam_operation_add`'s `operation` and of `cam_operation_edit`'s `changes`. An optional field is left out of the file when unset, and an operation without it saves, generates and posts as it reads; `null` in an edit clears it.

## Operation kinds

`kind` (the milling kinds; a lathe's in [CAM: turning on a lathe](../topics/cam-turning-on-a-lathe.md), Router Edge milling in [Router Edge](../topics/router-edge-router_edge.md)):

- `{"type": "facing"}`.
- `{"type": "contour", "side": "outside" | "inside" | "on"}`: [Contour](../topics/cam-contour.md).
- `{"type": "pocket"}`: [Pocket](../topics/cam-pocket-and-stock-contours.md).
- `{"type": "drill", "peck", "chip_break", "canned_cycle", "cycle", "dwell", "peck_reduction", "min_peck", "tip_through", "break_through", "holes"}`: [Drill](../topics/cam-drill-and-holes.md).
- `{"type": "adaptive", "max_engagement" | "optimal_load", "transition_type", "min_cutting_radius", "no_engagement_feed", "lift_height", "both_ways", "min_ramp_diameter", "max_ramp_stepdown", "ramp_clearance", "rest"}`: [Adaptive Clearing](../topics/cam-adaptive-clearing.md).
- `{"type": "rest", "from_tool", "source"}`: [Rest Machining](../topics/cam-rest-machining.md).
- `{"type": "chamfer_2d", "side": "outside" | "inside", "width", "tip_offset", "clearance"}`: [2D Chamfer](../topics/cam-2d-chamfer.md).
- `{"type": "helical_bore", "pitch", "angle", "finish", "holes"}`: [Helical Bore](../topics/cam-helical-bore.md).
- `{"type": "thread_mill", "thread", "diameter", "pitch", "starts", "side", "left_hand", "depth", "tip_radius", "passes", "constant_area", "spring_passes", "break_through", "holes", "already_drilled"}`: [Thread Milling](../topics/cam-thread-milling.md).
- `{"type": "deburr", "edges", "width", "tip_offset", "min_angle", "passes", "only", "exclude_holes", "clearance"}`: [Deburr](../topics/cam-deburr.md).
- `{"type": "roughing_3d", "adaptive", "fine_steps", "fine_step_down", "deep_first", "wide_where_shallow"}` (and with `adaptive` the settings of `adaptive`), `{"type": "raster_finish", "angle", "slope"}`, `{"type": "waterline_finish", "slope", "ramp"}`: [CAM: 3-axis operations](../topics/cam-3-axis-operations.md).
- `{"type": "horizontal_finish"}`: [CAM: Horizontal Finishing](../topics/cam-horizontal-finishing.md).
- `{"type": "round_finish", "pattern", "center", "outside_in", "stepover_radius", "slope"}`: [Round Finishing](../topics/cam-round-finishing.md).
- `{"type": "slope_finish", "areas", "slope", "overlap", "exclude_flats", "contact_only", "slope_from", "slope_to", "cusp", "order", "by_depth", "spiral_steep", "shallow", "spiral_shallow", "angle", "both_ways", "no_engagement_feed", "avoid_clearance"}`: [Slope Finishing](../topics/cam-slope-finishing.md).
- `{"type": "v_carve"}`, `{"type": "v_carve_clearance", "v_carve"}` and `{"type": "inlay", "half", "pocket_depth", …}`: [V-Carve](../topics/cam-v-carve.md), [V-Carve Clearance](../topics/cam-v-carve-clearance.md), [Inlay](../topics/cam-inlay.md).
- `{"type": "texture", "seed", "min_depth", "max_depth", …}`: [Texture](../topics/cam-texture.md).

## Tool and inputs

- `tool`: the number in the setup's machine's library. Generating refuses a cutter the kind does not take: a flat or bull nose end mill, Drill any; a contour with `side` `on` also an engraving cutter or a chamfer mill, its tip on the outlines; a 2D Chamfer only these.
- `inputs`:
  - `{"kind": "stock"}`;
  - `{"kind": "face", "body", "face"}`: a planar face level with the work plane, its loops at its height (a 3-axis operation's boundary takes a face of any shape: [CAM: 3-axis operations](../topics/cam-3-axis-operations.md));
  - `{"kind": "region", "sketch", "region"}`: a sketch profile;
  - `{"kind": "edges", "body", "edges"}`;
  - `{"kind": "curves", "sketch", "curves": ["c3"]}`: the sketch's curves by id. A sketch text's id is refused with `A CAM operation cannot follow a sketch text: Explode Text turns it into sketch curves to pick instead.` (`sketch.explode_text` makes a text curves), any other name that is no curve's id with `An input of sketch curves names the sketch's curves by their ids, as the sketch query lists them.`;
  - `{"kind": "point", "at"}`: a hole, a point reference or a cylindrical face's axis; for a [Helical Bore](../topics/cam-helical-bore.md) a hole's wall, a circular edge or a sketch circle. A point on a part's sketch or construction point becomes `{"point": [x, y, z]}` where it was when the part's component is taken in (Replace with a Link and Flatten), with `copies_of`, the bodies the part gave: on a nest's sheet the point goes with their copies. A typed text keeps it too. An edit that gives the same point without `copies_of` keeps it;
  - `{"kind": "body", "body", "occurrence"}`: the 3-axis operations'.
  - `{"kind": "avoid", "body", "face", "occurrence"}`: a face Slope Finishing keeps away from. Each but the stock with its `occurrence` ([Occurrences](../topics/cam-setups-operations-and-machines.md#occurrences)). Edges of the operation must be level with the work plane ("Edges of the operation are not level with the work plane."), but a 2D Chamfer's ([along a sloped edge chain](../topics/cam-2d-chamfer.md)).

## Depths, heights and passes

- `depths` `{top, bottom, step_down}`.
- `heights` `{clearance, retract, feed}`. **Feed Height** (`feed`, a value or an expression in millimetres, work Z): the rapid down before a plunge or an entry (a helix, a ramp, a lead) ends there and the plunge feed starts there; the lifts between passes stay at the Retract Height. Left out: at the Retract Height. It must be between the Top and the Retract Height ("The feed height must not be below the top.", "The feed height must not be above the retract height.", in the operation's error). Facing, Contour, 2D Chamfer, Pocket, Adaptive Clearing, Rest Machining, Helical Bore, 3D Roughing, Raster, Waterline and Horizontal Finishing use it (an Adaptive Clearing's Ramp Clearance Height no higher than it); Drill does not (its retract height is the cycle's R plane), nor the lathe's operations.
- `stepover`: Pocket, Facing, Helical Bore and the 3-axis operations use it. Adaptive Clearing and Rest Machining do not (neither engine uses one): a `stepover` saved with them is read, kept and written as it is and does not change their toolpaths or make them out of date; the application's panel shows no Stepover for them, and an edit there sends `stepover` null, which clears a saved one.
- `stock_to_leave`: the walls' (the panel's Radial (wall) Stock to Leave). `axial_stock_to_leave` (Axial (floor) Stock to Leave, on Contour, Pocket, Adaptive Clearing, Rest Machining and Helical Bore): the bottom cut this much higher, the floor left for a finishing pass; zero or more, refused when it reaches the top; none: 0, the bottom as it is. On 3D Roughing what the bodies' floors keep (none: the `stock_to_leave`, as on the walls), on Horizontal Finishing what each level area keeps (none: 0). Off those operations: "Axial (floor) Stock to Leave is for contours, pockets, adaptive clearing, rest machining, 3D roughing, horizontal finishing and helical bores."
- `cutting` `{spindle_rpm, feed, plunge_feed, ramp_feed}`: the tool's where left out; `ramp_feed` the feed of ramps and helixes going down, empty 70 % of the feed; an operation made before it, without `ramp_from_feed: true`, ramps at the plunge feed.
- `direction` (`climb`, `conventional`), `spindle` (`cw`, `ccw`), `coolant` (`off`, `flood`, `mist`, `air`).
- **Defaults:** the top is the stock's top; the bottom is the parts' top for facing and a pocket face's or profile's height for the clearing operations (milling Contour and Drill: [Automatic Bottom](../topics/cam-an-operations-fields.md#automatic-bottom-in-milling); the 3-axis operations: the stock's bottom). The step down is the calculator's for the setup's stock material and machine ([Auto values of empty fields](../topics/cam-an-operations-fields.md#auto-values-of-empty-fields)), without a stock material the smaller of the tool's flute length and diameter (drilling: the flutes, or a diameter per peck); the clearance the setup's safe height above the stock and the retract 2 mm above the top. Arcs about the tool axis stay arcs (G2/G3).

## Entry, leads and tabs

- `entry`: `{"kind": "plunge"}`, `{"kind": "ramp", "angle"}` or `{"kind": "helix", "radius" | "diameter", "angle"}`. Refused on facing and drilling.
  - **Helical Ramp Diameter:** `diameter` gives the helix by the diameter of the circle the tool's center follows (a length, more than 0, else refused with "The Helical Ramp Diameter must be more than 0."). It is taken in place of `radius` when both are given; the engine takes the radius, half of it, so a `diameter` cuts what half of it as a `radius` cuts. A helix with neither turns at a quarter of the tool's diameter. The Pocket, Adaptive Clearing and 3D Roughing panels write `diameter` (the Contour and Rest Machining keep `radius`), so an edit there turns a saved radius into the equal diameter: a plain value doubled in its unit (`"1.5 mm"` gives `"3 mm"`), an expression kept and doubled (`"hr"` gives `"(hr) * 2"`).
  - **No room for it:** a ramp runs along at least the tool's radius of the cut, a shallow level at less than `angle`. Where the cut is shorter than that and no helix fits, the tool goes straight down, and the operation's `notes` say so with the places ("The tool goes straight down in 2 places: the cut is too short there for a ramp. Use an end mill that cuts at its center."): Contour, Pocket, Rest Machining, 3D Roughing, 3D Adaptive Clearing, V-Carve Clearance, and Adaptive Clearing with a ramp (its helix has a note of its own).
  - Entries, holding tabs (laid out by their `count`, by their `spacing` or at their `positions`) and leads go to the engine's contour, pocket and rest as they are.
- `lead` `{radius, linear, kind}`: `linear` the Linear Lead-In Distance (none: 0); `kind` `arc` (default), `perpendicular` or `straight`. `lead_out` (a Contour's or 2D Chamfer's lead out of its own, the same fields; none: Same as Lead-In).
- `entry_positions` (a Contour's or 2D Chamfer's Entry Positions: `point` inputs); Generate's operation `notes` say when one is not used.
- `predrill_positions` (Adaptive Clearing's Predrill Positions on a mill setup: `point` inputs, a hole by its edge): a closed area with one in it is gone down into there, straight at the plunge feed, with no helix or ramp, and cleared from there out. The pick is trusted, no hole is looked for. `notes` say of each one used which hole it needs ("The tool goes straight down at a predrill position: drill a hole there first, at least 6 mm wide and down to Z-8 mm."), with the point as its place and its work X and Y in the detail (a placed tail, as a refusal's raw `error` has), and when one is not used, why, the same way ("A predrill position is not used: it is outside the areas."). A note, a refusal or a tapping's finding with a height gives it in millimeters with the unit ("Starts at Z-2 mm, …"); its detail has the height alone ("Starts at Z-2, …"). On another operation "Predrill Positions are for Adaptive Clearing.".
- `tabs` `{count, width, height, shape}`, with `spacing` or `positions` in place of `count`: a Contour's holding tabs; on another operation "Holding tabs are for contours.". `count` gives each outline that many tabs (1 to 64, else "An outline has 1 to 64 holding tabs."); `spacing` (a length value, a parameter too) a tab about every `spacing` mm along each outline, `round(length / spacing)` of them and at least one, so a long outline gets more than a short one. A spacing of 0 or less is refused with "The spacing of the tabs must be more than zero." (an expression when Generate evaluates it), both or neither with "Holding tabs are laid out by their count or by their spacing, not both." and "Holding tabs need their count, their spacing or their positions.". Tabs that do not fit along an outline fail at Generate with "The tabs do not fit along an outline; use fewer or narrower tabs.". The operation reports the field it was given back; a file of before the spacing (`count`) reads and saves as it was and its toolpaths stay up to date.
  - `positions` (a list of `point` inputs, `{"kind": "point", "at": {"point": [x, y, z]}}` or any other point reference, with its `occurrence`): one tab for each, centered at the place of its nearest outline nearest the point; an outline without one gets no tabs. An empty list, another kind of input, and a `count` or `spacing` beside it are refused in words, as is a lathe's operation round the spindle axis. At Generate placed tabs that overlap ("Two placed tabs overlap; move them apart or make the tabs narrower."), that do not fit where they are, or that lie over an entry position fail with the place; they are never moved.
  - `shape`: `flat` (default, left out when saved) or `triangular` (the tool climbs along the outline to `height` at the tab's middle and down again, never straight up), with any of the three.

## Notes, name and suppression

- `notes`: a string, lines split by `\n`; `""` clears them, trailing blanks trimmed. Kept as the operation's `notes` (left out of the file and of `cam_data` when empty), written by every milling post as one comment line each after the operation's name comment (empty lines skipped; not where the post's comments are off). The fingerprint leaves them out: an edit of the notes alone keeps the toolpath up to date. Turning operations do not write them.
- `name`, `suppressed`, `visible` ([the eye](../topics/cam-setups-operations-and-machines.md#the-setups-and-an-operations-eye)).

## Automatic Bottom in milling

An explicit `depths.bottom` always takes precedence. For a new operation, an empty bottom uses a common selected floor for Contour or a common identifiable blind-hole depth for Drill. An Outside Contour of the stock outline or a body's exterior top outline cuts to stock bottom. An Inside or Outside Contour whose inputs are all edges takes the depth of the opening beside them ([Auto Bottom on picked edges](../topics/cam-an-operations-fields.md#auto-bottom-of-a-contour-on-picked-edges)). If the picks do not establish a single safe depth, set an explicit bottom: "Auto Bottom needs level floor faces, edges beside an opening, or an outside contour on a top face. Set Bottom explicitly for this selection."

A saved operation without `auto_bottom_from_selection: true` keeps the stock bottom (`legacy_stock_bottom`). Set that field in `cam_operation_edit` to opt in; leaving it out of an edit preserves the saved setting. A new milling Contour or Drill resolves from its picks.

Successful milling Contour and Drill entries in `cam_generate` and `cam_toolpaths` include `resolved_bottom` (work Z in mm) and `bottom_source` (`explicit`, `picked_floor`, `blind_hole`, `stock_cutout` or `legacy_stock_bottom`). The stock-bottom rule also returns `warnings` on that operation. Preview and posting use the same depth calculation.

**Before an operation is kept:** `cam_auto_bottom` gives the depth a milling Contour or Drill cuts to with its Bottom left empty, as Generate, the toolpath preview and the post resolve it, for an operation that is not added or changed yet; the operation panels show the same depth in the empty Bottom field, read with `cam_operation_auto`. Nothing is changed.

### Auto Bottom of a contour on picked edges

A milling Contour with side `inside` or `outside`, every input of kind `edges` (closed outlines or open ones), an empty `depths.bottom` and `auto_bottom_from_selection: true` resolves its Bottom from the opening beside the edges, the same in `cam_generate`, the toolpath queries, `cam_auto_bottom` and `cam_operation_auto` (one function):

- The outlines are looked at in several places along each piece (one per 5 mm, 3 to 12 a piece; the middle of each piece only when the outlines have more than 64 pieces). At each place a vertical line 0.05 mm to either side of the outline, from 0.05 mm above the edge down to below the stock, is crossed with every picked body, each placed by its occurrence in the setup's work coordinates (a placement that is not a rigid motion or a mirror is refused). A side is the part when it starts in material or meets it within 0.05 mm of the edge's height; else it is open, with the first material it meets as its floor, or none (through).
- One side open: its floor, which must be met at the same height 0.15 mm from the edge too (level; a fillet or slope at the wall's foot is refused), gives `picked_floor`; an opening through gives the stock's bottom, `stock_cutout`. The open side must be the one the contour cuts (inside the outline for `inside`, outside for `outside`), else "The opening beside the picked edges is on the other side of the contour. Choose the other side, or set Bottom explicitly for this selection."
- The part on both sides (the lower edge of a wall, on a floor): the edge's own height, `picked_floor`.
- Every place must give the same depth (within 1e-6 mm), below the cut's top and not below the stock's bottom; the source is `stock_cutout` when all places cut through, else `picked_floor`. Otherwise, and when both sides are open: "Auto Bottom finds no single depth under the picked edges. Set Bottom explicitly for this selection."
- An open outline (one edge or an open chain) has no inside: cut `outside`, the tool runs on its side away from the part, the opening's, and takes the depth there; cut `inside`, it runs on the part's side and is refused with the other-side message. Each outline is checked on the side it is cut on, a flipped one (`flipped_outlines`) on its flipped side; a lone outline's own side decides, so a flipped exterior is no cut-out.
- On the Line, faces, sketch picks and mixed picks follow the general rules above; an explicit Bottom, the Drill's rule and saved operations without `auto_bottom_from_selection` are not affected.

## Auto values of empty fields

`cam_operation_auto` gives the values a milling operation takes for its empty fields, before anything is generated; the operation panels show them as their Auto values. They are worked out by the code the toolpath is computed with, so Generate, the toolpath preview and the post cut with them. The design is unchanged.

```json
{"query": "cam_operation_auto", "setup": 1,
 "changes": {"kind": {"type": "pocket"}, "tool": 1,
             "inputs": [{"kind": "face", "body": "F1.b0", "face": "F2:bottom"}]}}
```

An entry is `{value, source}` in millimetres (work Z for the heights and depths, millimetres per minute for the feeds, rpm for the spindle speed); `source` is `set` for a value the operation sets. The fields and the sources of their empty values:

- `top`: `stock_top`. `clearance`: `safe_height` (the setup's). `retract`: `above_top` with `above` (2 mm over the top; a rigid tapping three of the tap's pitches when that is more), or `clearance` when that is lower. `feed_height`: `retract` (the Retract Height's value) when not set.
- `bottom`: `bodies_top` (Facing: the top of the bodies, when it is below the top); `picked_floor`, `stock_cutout` or `legacy_stock_bottom` (Contour); `blind_hole` or `legacy_stock_bottom` (Drill); `picks` (Pocket, Adaptive Clearing, Rest Machining: the depth of the picks); `followed_picks` (a Rest Machining that follows a chosen operation and has no areas of its own: the depth of the chosen operation's, which its toolpath cuts; none while the chosen operation cannot be followed, as Generate then refuses it); `stock_bottom` (the 3-axis operations). A clearing whose regions lie at different depths gives `{min, max, source: "picks_by_region"}` (`followed_picks_by_region` for the chosen operation's areas) and no `value`: each region is cut to its own floor. A saved Contour or Drill without `auto_bottom_from_selection` keeps the stock's bottom (`legacy_stock_bottom`) until `changes` turns it on.
- `step_down`, `stepover`, `helix_radius`, `helix_diameter`: `tool`, with `of` (`diameter`, `flutes`: the flute length, `flat`: the width the tool's end cuts flat, `tip`: the diameter of a tapered mill's ball tip, which stands for the diameter in Raster and Round Finishing's and 3D Roughing's stepover and in the helix) and `share` (Pocket's and Horizontal Finishing's stepover 0.4 of the flat, Facing's 0.6 of the diameter, 3D Roughing's 0.4 and Raster Finishing's 0.1 of the diameter, the helix radius 0.25 and the helix diameter 0.5 of the diameter), or the value given.
- `spindle_rpm`, `feed`, `plunge_feed`: `tool` with `of: "cutting"` (the tool's cutting values), or `of: "cutting_data"` with `material` and `material_name` (its row for what the setup's stock material cuts like, or for that material itself); `of: "cutting"` with `missing_material` and `missing_material_name` when the setup has a stock material the tool has no row for. The ids and names are the design's materials'.
- `step_down`, `spindle_rpm`, `feed` and `plunge_feed` of a Facing, Pocket, Contour, Trace, Rest Machining, Adaptive Clearing, 3D Roughing or V-Carve Clearance whose setup has a stock material: `calculator`, with `material`, `material_name` and, when something held the value, `limit` (`power`, `max_rpm`, `min_rpm`, `max_feed`, `max_feed_z` (a plunge feed), `flutes`). A speed or feed held by the tool's row has the row's source above. The operation's own values are kept and counted. Where these operations take the tool's own values, `uncalculated` says why: `no_material`, `no_cutting_values` (the material's) or `not_calculated` (the tool, or a value typed). The shop's cutting data (`cam_cutting_data`) is not used, so that a design gives the same program on every computer.
- `ramp_feed`: `feed` with `share` (0.7 of the feed), `ramp_angle` where that would take a steep ramp or helix down faster than the plunge feed (the feed along it that goes down at the plunge feed), or `plunge_feed` for an operation made before the Ramp Feed per Minute.
- `min_ramp_diameter` (Adaptive Clearing and 3D Adaptive Clearing, with a helix): `tool`, a fifth of its diameter; `helix_diameter` where the helix is smaller.
- `no_engagement_feed` (Adaptive Clearing): `machine_max_feed` (the setup machine's maximum feed), or `cutting_feed` where the cutting feed is more than that.
- `stock_to_leave`: `none` (0) for the operations that leave stock.
- `drill_cycle` (a drilling's Cycle Type `auto`: its choice), `chamfer_width`, `chamfer_tip_offset` and `chamfer_clearance` (a 2D Chamfer's, with the source `set`, `default`, `sharp_tip` or `flat_tip`).

A field that cannot be worked out is left out: nothing picked yet, a floor that is not below the top, picks that resolve no Bottom, no tool of that number, a tool without cutting values, a stepover the operation does not use (Adaptive Clearing, Rest Machining, the 3D Roughing with adaptive clearing). Turning setups and live tools on a lathe give no values.

## A height picked in the model

`cam_height_of` gives the work Z, in the setup's work coordinates, of a vertex, a sketch point or a point (`at` as an operation's inputs name them), of an edge level with the work plane (all of it at one Z) or of a flat face level with it. A face that is not flat or not level is refused with "A face for a height must be flat and level with the work plane.", an edge that is not level with "An edge for a height must be level with the work plane: pick a level edge, a point or a flat face.", a face's or edge's body that is gone with "The face's body is gone." / "The edge's body is gone.". The operation panels' Pick boxes beside the heights use it.

```json
{"query": "cam_height_of", "setup": 1, "at": {"body": "F1.b0", "face": "F1:top"}}
```

## Select Chain: the outline of an edge

`cam_edge_chain` gives the whole outline one picked edge stands for, so that a contour round a slot, a hole or a part's outside needs one click: the face beside the edge that is level with the setup's work plane (its plane, placed by the occurrence the edge was picked in, across the work Z), and the edges of that face's boundary loop that holds the edge, starting at the edge and going round the loop counterclockwise seen from above the work plane, however the geometry kernel lists or turns them. The face's other loops (the outside of a slot's face, its holes) stay out; the loop is followed corner to corner, not along tangency only, so a rectangular slot gives its four edges. The application's **Select Chain** (app/COMMANDS.md, the Contour panel's Outlines, 2D Chamfer's Edges, the Areas of Pocket and Adaptive Clearing) adds them.

Refused in words, nothing else changed: an unknown setup, a body not at the timeline marker, a placement that cannot be told (a component placed more than once without `occurrence`), and a boundary that does not say which loop is meant:

- an edge beside no level face (a vertical edge): "The edge borders no face level with the work plane: pick its edges one by one.";
- an edge between two level faces: "The edge lies between two faces level with the work plane: pick its edges one by one.";
- an edge not found in the level face's boundary: "The edge is not found round the level face beside it: pick its edges one by one.";
- a loop that meets another loop at a corner (more than one way on): "The outline round the edge meets another outline at a corner: pick its edges one by one.";
- a loop that does not close: "The outline round the edge does not close: pick its edges one by one.";
- a loop with an open edge without a lasting name: "The outline round the edge has an edge that cannot be picked: pick its edges one by one."

With `any_height` an edge refused above gives a way round at any height: the edges that go on from it without a corner when they close seen from above (`face` is null then), else the loop round the face beside it, the far larger one of two. "The edge lies between two faces with an outline each: pick the edges of the area one by one." when neither is.

`cam_edge_path` gives the edges between picked ones, the shortest way along the body's edges (an edge beside none of the picks' faces counts twice), `closed` whether the picks and these close:

- with `to`: from the picks to this edge, whatever the length; refused when no edges lead there;
- with `to` and `small`: what a click on `to` brings, the edges shorter than the longest pick beside the gap and together no longer than the two, and a last small gap that closes them, its edges each shorter than every edge clicked and together no longer than half of the picks. So the third side of a rectangle does not bring the fourth, as long as the one across from it, and the fourth brings the last corners. `brought` names the picks that earlier answers gave; one not named counts as clicked. Picks that close by a shorter way than the one to other picks are an area of their own, and the two are not joined. Without `any_height` a way to other picks with another about as long (up to half as long again) is taken only when the two together close the area: the two ends of a slot, its long sides picked. None is no refusal;
- with `small` alone: none, only `closed`;
- else every gap, the shortest first; refused when they do not close.

With `any_height`, `across` (left out when there are none) names those of `edges` that lead down a wall and up again, straight across a bay for one, where another way between the same ends stays nearer their height and encloses something else seen from above. They are taken all the same: the caller says so. Only a leaning wall gives such a way: an upright edge has no length seen from above and is in none, so a bay with upright walls is gone round. The query stops when its job is canceled.

Without `any_height` only edges level with `to` in the work plane count.
