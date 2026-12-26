# CAM: points profiles for turning

A lathe setup keeps points profiles: tables of points, as lathe drawings are dimensioned, that Turn Roughing and Turn Finishing follow in place of the model's section. A setup without bodies turns its bar alone, so that a job typed from a drawing needs no model.

The profiles are `lathe.profiles` of `cam_setup_add` and `cam_setup_edit` (the whole list, as `lathe` is set):

```json
{"lathe": {"stock_diameter": 44, "stock_length": 30, "profiles": [
  {"id": 1, "name": "Step", "points": [
    {"x": 36, "z": 0},
    {"x": 36, "z": -6},
    {"x": 40, "angle": "90 deg", "corner": 1, "chamfer": true},
    {"z": -10, "angle": 180}]}]}}
```

- `id`: unique in the setup, the number operations name; `name`: shown in the Geometry choice. Both are kept as given through a save.
- `points`: the rows ([Points profile rows](../topics/cam-points-profiles-for-turning.md#points-profile-rows)).
- `visible` (optional, default true; written only when false): the profile's eye in the Browser: it is drawn in the view while its setup is shown. It is display state, like a setup's `visible`: changing it puts no toolpath out of date.

```json
{"id": 1, "name": "Pin", "points": [...], "visible": false}
```

- At most 64 profiles a setup, 500 rows a profile, a name each, their ids apart. Two profiles of one id are refused in words: "Two points profiles of a setup have one id."; a file that has them opens without its CAM, saying so (as for two operations of one id).

`cam_points_path` draws a profile's rows without keeping them ([CAM: turning on a lathe](../topics/cam-turning-on-a-lathe.md)).

## Points profile rows

- Each row is a point the contour runs through in order, with straight lines: `x` a diameter, `z` from the work zero (minus towards the chuck). A row may leave out `x` or `z` and give `angle`, the angle of the line from the row before (degrees from +Z, counterclockwise with X up: 180 along the axis towards the chuck, 90 straight out, 270 straight in): the missing coordinate is where that line meets the one given. The first row gives both. An angle given with both coordinates must be the line's own (within 0.01 degrees).
- `corner`: a radius at that row's point, tangent to both lines; with `chamfer` true a chamfer, that far back along both lines. The first and last rows have none.
- Every value is the design's: a number (millimetres, degrees) or an expression with units and parameters (`"d"`, `"-6 mm"`, `"90 deg"`), kept as typed; a parameter a profile uses is not deleted and follows its new name.
- **Rows that cannot be made** are refused in words with the row, where the profile is used (Generate, `cam_points_path`), prefixed "Points profile Step: " at Generate: "The first point needs both X and Z.", "Point 3 needs X and Z, or one of them and the angle of the line to it.", "Point 2: a line at 180 degrees never reaches the coordinate given.", "Point 2: a line at 180 degrees runs away from the coordinate given.", "Point 2: the angle given is not the angle of the line from the point before: leave X, Z or the angle empty.", "Point 2: the corner's radius (3) does not fit on its lines.", "Point 4: the first and last points have no corner to round or cut off.", "Point 2 is the same as the point before it.", "A points profile needs two points at least.". A missing coordinate is never guessed.

## Operations that follow a points profile

Turn Roughing and Turn Finishing take `turning.profile` (a profile's id; the model's section when left out). The operation follows the profile on its side (`outside` or `inside`) with the setup's stock and its own limits, allowances and plunge, as it follows the model:

- A profile that **starts behind the part's face** has the stock's surface (the bar's radius outside, its bore inside) in front of its start, and its start is the operation's `limit_from`, or the user's `limit_from` when that is nearer the chuck ([Turning limits along Z](../topics/cam-turning-limits-and-the-spun-target.md#turning-limits-along-z)): the stock in front is left, the tool comes in over it at the clearance and goes down no steeper than its entry angle, with that section's refusals.
- **In another setup** the operation follows no profile: the ids are each setup's own, and another profile may have the same one there. `cam_operation_move`, `cam_operations_paste` and `cam_operation_duplicate` into another setup leave `turning.profile` out, and the first two name the operation in `needs_picks`, to choose its geometry; until then it follows the model. Its other values stay. A setup pasted whole (`cam_setup_paste`) brings its profiles, and its operations keep following them.
- A finish into undercuts counts only the roughings before it of the same side and spindle that **follow the same geometry** (the same profile, or both the model), each within its own limits.
- An operation naming a profile its setup does not have is refused: "Turn Finishing 1 follows a points profile the setup does not have: choose another geometry for it first." Other turning kinds refuse a profile: "Turn Facing 1: only Turn Roughing and Turn Finishing follow a points profile." A file where the profile is gone opens; the operation fails at Generate: "The operation's points profile is no longer in the setup: choose another geometry."
- **Edited into another setup** (`cam_operation_edit` with `setup`), the operation follows the profile `changes` name in `turning.profile`, one of the setup it goes into, else the model: the ids are each setup's own, and the profile it followed stays behind. The tool, the profile and the other changes are checked once, in that setup, so they may be ones the setup it leaves does not have. One undo step.
- **What a toolpath depends on:** an operation's fingerprint counts only the profile it follows, and of that profile only its rows, with their values as the parameters evaluate them; its name and its eye do not count. Editing the rows of the profile an operation follows puts that operation out of date (and a finish counting a roughing that follows it), and so does a change of a parameter its rows use. Adding a profile, copying one, renaming one, hiding one or editing another profile's rows leaves the generated toolpaths up to date; so does deleting an unused one. Operations without `profile` follow the model.

## Points profiles edited, copied, shown and deleted

The application edits a profile from the operations that follow it (the Points Profile panel), copies it as the base of another contour, draws it on the stock with its eye in the Browser, and deletes it from the Browser (app/COMMANDS.md).

- **A copy** is a new entry of `lathe.profiles` with a new `id` and the rows as they are. Points Profile writes it with Save as a new profile. The original profile and the operations that follow it are unchanged.
- **Deleting** a profile is a `cam_setup_edit` whose `lathe` leaves it out of `profiles`. A profile in use stays: when operations of the setup follow it (`turning.profile`), the edit is refused before anything changes, naming the profile and every such operation: "Turn Roughing 1 and Turn Finishing 1 follow the points profile Pin: change their Geometry first."; with one operation "Turn Finishing 1 follows the points profile Pin: change its Geometry first." Any edit that drops the profile is checked so, also one that clears `lathe`. Once no operation follows it (their Geometry changed, or the operations deleted first), the profile goes.
- **An unused profile** goes in one undo step. It is not part of any operation's fingerprint, so the generated toolpaths stay up to date. Undo brings it back as it was, `visible` included.
- **Profiles and manual G-code together:** `lathe` replaces the whole lathe values, so a client that takes profiles and blocks of `manual_code` out of one setup writes one edit with both changes; two edits made from the same state would put back what the other took out.

## A lathe setup without bodies

A setup with no bodies (none picked and none in the design) turns its bar alone, everything given explicitly, and carries a whole job on an empty design: `cam_setup_add` with `stock` `{"kind": "around_bodies", "top": 1}` and `lathe` `{"stock_diameter": 30, "stock_length": 60, "profiles": [...]}`, then Turn Facing, and Turn Roughing and Turn Finishing with `turning.profile`; `cam_generate`, `cam_post` and `cam_simulate` as for a modeled part.

- **The frame:** the spindle axis (`wcs.z`, an axis; the design's Z when left out), the work zero on it (`wcs.origin` a point; else where the axis passes the design's origin, or the axis's own point).
- **The bar:** `stock` `around_bodies` with `lathe.stock_diameter` and `stock_length` (its face `top` in front of the work zero), or a stock `body`; `stock_bore` makes it a tube. The turned part is the bar from the work zero towards the chuck.
- **Facing** cuts the top margin down to Z 0 (the part's face at the work zero), across the centre on a bar; on a tube it stops inside the bore, the clearance short of it. The tube's part starts with its bore: its `inside` runs from the bore at the face to the bar's back, its `outside` from the bore outwards.
- **Roughings and finishes** need a points profile ("The setup has no bodies to turn: choose a points profile as the operation's geometry.").
- **Simulate** compares the turned section with the profile followed on each side: the profile of the last finish of each side on the main spindle, else of the last roughing. A bore profile that ends before the part's back is continued there by the tube's own bore, so the bore behind it is not read as cut into. The 3D stock (`solid`) has no part mesh to compare with: its cubes are compared with that same section revolved about the axis. `solid.left` is the material more than half a cube outside it, `solid.gouge` the cubes cut away more than half a cube inside it (a cube on the surface, a shoulder or the face counts as neither). Setups with bodies compare with their mesh.
- **Refusals** in `cam_setups`' `work.error` (and each operation's error at Generate) say what to change:
  - no bar size (or only one of the two): "The setup has no bodies to turn: give the bar's diameter and length to turn points profiles without a model.";
  - a bar no longer than its top margin: "The bar must be longer than the stock in front of its face: make Bar Length longer than Top Margin.";
  - the work zero at the part's back (`wcs.origin` `part_back`), which leaves no part: "With the work zero at the back of the part, a setup without bodies has no part to turn: put the work zero at the front of the part or of the stock.";
  - a stock body that does not reach past the work zero: "The stock body does not reach from the work zero towards the chuck: put the work zero at the front of the stock or on the stock body.";
  - the sub-spindle's hand-over: "The sub-spindle takes a part over only in a setup with bodies to turn."
