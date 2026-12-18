# CAM: Points profiles for turning

A setup without bodies turns its bar alone, so that a job typed from a drawing needs no model.

**The profiles** are `lathe.profiles` of `cam_setup_add` and `cam_setup_edit` (the whole list, as `lathe` is set):

```json
{"lathe": {"stock_diameter": 44, "stock_length": 30, "profiles": [
  {"id": 1, "name": "Step", "points": [
    {"x": 36, "z": 0},
    {"x": 36, "z": -6},
    {"x": 40, "angle": "90 deg", "corner": 1, "chamfer": true},
    {"z": -10, "angle": 180}]}]}}
```

- `id`: unique in the setup, the number operations name; `name`: shown in the Geometry choice. Both are kept as given through a save.
- Each row is a point the contour runs through in order, with straight lines: `x` a diameter, `z` from the work zero (minus towards the chuck). A row may leave out `x` or `z` and give `angle`, the angle of the line from the row before (degrees from +Z, counterclockwise with X up: 180 along the axis towards the chuck, 90 straight out, 270 straight in): the missing coordinate is where that line meets the one given. The first row gives both. An angle given with both coordinates must be the line's own (within 0.01 degrees).
- `corner`: a radius at that row's point, tangent to both lines; with `chamfer` true a chamfer, that far back along both lines. The first and last rows have none.
- Every value is the design's: a number (millimetres, degrees) or an expression with units and parameters (`"d"`, `"-6 mm"`, `"90 deg"`), kept as typed; a parameter a profile uses is not deleted and follows its new name.
- At most 64 profiles a setup, 500 rows a profile, a name each, their ids apart. Two profiles of one id are refused in words: "Two points profiles of a setup have one id."; a file that has them opens without its CAM, saying so (as for two operations of one id).

**Rows that cannot be made** are refused in words with the row, where the profile is used (Generate, `cam_points_path`), prefixed "Points profile Step: " at Generate: "The first point needs both X and Z.", "Point 3 needs X and Z, or one of them and the angle of the line to it.", "Point 2: a line at 180 degrees never reaches the coordinate given.", "Point 2: a line at 180 degrees runs away from the coordinate given.", "Point 2: the angle given is not the angle of the line from the point before: leave X, Z or the angle empty.", "Point 2: the corner's radius (3) does not fit on its lines.", "Point 4: the first and last points have no corner to round or cut off.", "Point 2 is the same as the point before it.", "A points profile needs two points at least.". A missing coordinate is never guessed.

**Turn Roughing and Turn Finishing** take `turning.profile` (a profile's id; the model's section when left out). The operation follows the profile on its side (`outside` or `inside`) with the setup's stock and its own limits, allowances and plunge, as it follows the model:

- A profile that **starts behind the part's face** has the stock's surface (the bar's radius outside, its bore inside) in front of its start, and its start is the operation's `limit_from`, or the user's `limit_from` when that is nearer the chuck ([Turning limits and the spun target](../topics/cam-turning-limits-and-the-spun-target.md)): the stock in front is left, the tool comes in over it at the clearance and goes down no steeper than its entry angle, with that section's refusals.
- A finish into undercuts counts only the roughings before it of the same side and spindle that **follow the same geometry** (the same profile, or both the model), each within its own limits.
- An operation naming a profile its setup does not have is refused: "Turn Finishing 1 follows a points profile the setup does not have: choose another geometry for it first."; so is a setup edit that takes away a profile in use, naming the profile and every operation that follows it ([Points profiles deleted](../topics/cam-points-profiles-deleted.md)). Other turning kinds refuse it: "Turn Facing 1: only Turn Roughing and Turn Finishing follow a points profile." A file where the profile is gone opens; the operation fails at Generate: "The operation's points profile is no longer in the setup: choose another geometry."
- The profile an operation follows is part of its fingerprint: editing it puts that operation out of date (and a finish counting a roughing that follows it); editing another profile does not. Operations without `profile` keep their toolpaths and generate as before.

**A setup without bodies** (none picked and none in the design) turns its bar alone, everything given explicitly: the spindle axis (`wcs.z`, an axis; the design's Z when left out), the work zero on it (`wcs.origin` a point; else where the axis passes the design's origin, or the axis's own point), and the bar: `stock` `around_bodies` with `lathe.stock_diameter` and `stock_length` (its face `top` in front of the work zero), or a stock `body`; `stock_bore` makes it a tube. The turned part is the bar from the work zero towards the chuck: Turn Facing cuts what is in front of the zero; roughings and finishes need a points profile ("The setup has no bodies to turn: choose a points profile as the operation's geometry."). Without the bar's size `cam_setups` gives the setup's `work` the error "The setup has no bodies to turn: give the bar's diameter and length to turn points profiles without a model.". A bar that does not reach past the work zero is refused saying what to change ([A lathe job without a model end to end](../topics/cam-a-lathe-job-without-a-model-end-to-end.md)), and so is the sub-spindle's hand-over ("The sub-spindle takes a part over only in a setup with bodies to turn."). `cam_simulate` compares the turned stock with the profile of the last finish of each side on the main spindle (else of the last roughing).

**The query `cam_points_path`** `{setup, points}` (the rows as `lathe.profiles` keeps them) gives the contour the rows make, as Points Profile draws it while its panel is open: `{work, toolpath: {moves}}`, a rapid to the first point, then lines and arcs with the corners, in work coordinates; `{error}` with the row's refusal; the design unchanged. `work` is the setup's frame as `cam_setups` gives it (its `error` while the frame cannot be made: the rows are still checked).
