# CAM: Slope Finishing

A 3-axis operation (the others in [CAM: 3-axis operations](../topics/cam-3-axis-operations.md), whose bodies, boundary and refusals it shares) that finishes shallow and steep surfaces in one go: loops or parallel passes on the shallow ones, passes of constant height round the steep ones.

`{"type": "slope_finish", "areas", "slope", "overlap", "exclude_flats", "contact_only", "slope_from", "slope_to", "cusp", "order", "by_depth", "spiral_steep", "shallow", "spiral_shallow", "angle", "both_ways", "no_engagement_feed", "avoid_clearance"}`:

- `areas`: `both` (when left out), `steep` or `shallow`: only that kind of surface is cut.
- `slope`: the angle between shallow and steep (degrees from the horizontal, 5 to 85); 30 when left out. A face at just this angle goes one way as a whole.
- `overlap` (a length along the surface): how far the passes run on past the border; three stepovers when left out. The levels do not run on over the top of a wall, but with `areas` `"steep"`.
- `exclude_flats`: true leaves the level floors to Horizontal Finishing, and a note on the operation says so; left out they are cut too.
- `contact_only`: true ends the passes at a sharp edge with nothing to cut behind it: the boundary runs along the edge, or the face behind it is left out (`exclude_flats`, `slope_from`, `slope_to`). The edge itself is still finished. Left out the passes roll on over the edge as far as the boundary and the `overlap` let them, as in designs from before.
- `slope_from`, `slope_to`: only surfaces this steep are cut (degrees from the horizontal); 0 and 90 when left out. Refused unless the first is less than the second.
- `cusp` (a length): how high the ridges between the passes may be; 0.005 mm when left out. It gives the operation's `stepover` and `depths.step_down` (0.346 and 0.3 mm with a 6 mm ball); each of them set is taken as set. The levels keep to it on walls of 60 degrees and more; from the split angle up to there their ridges are higher, up to three times at 30 degrees.
- `order`: `top_first` (when left out) cuts the walls and the shallow areas by their highest points, `steep_first` all the walls first, `shallow_first` the shallow areas first.
- `by_depth`: true cuts all the walls level by level; left out each wall is cut to its bottom before the next.
- `spiral_steep`: goes down round closed walls in one spiral; false by a short step down between the levels.
- `shallow`: `scallop` (when left out), loops that follow the area's outline, `stepover` apart along the surface, or `parallel`, straight passes `stepover` apart seen from above.
- `spiral_shallow`: true goes from loop to loop in one spiral; left out by a short step over.
- `angle`: the parallel passes' direction (degrees from the work X); 0 when left out.
- `both_ways`: true cuts open passes round the walls to and fro.
- `no_engagement_feed`: the feed back over a pass just cut, where that is quicker than lifting; the cutting feed when left out. The low ways from cut to cut take it too, when left out the machine's `max_feed`.
- From cut to cut the tool goes up only 2 mm over the part and what may still stand, where this operation has cut the ground on the way before; else, below the setup's `clamp_height`, and where that way would come too near to the faces to avoid or leave the boundary, over the retract height.
- Faces to avoid are inputs `{"kind": "avoid", "body", "face", "occurrence"}`: nothing is cut, and no way from cut to cut goes, where the tool would come nearer to them than `avoid_clearance` (a length, 0 when left out) or the stock to leave when that is more. They may be of any body, also of one that is not machined; the rest of the body is not avoided. With the clearance they must be under the retract height ("The faces to avoid reach up to the retract height with their clearance: raise it above them."). Only this operation takes them.
- It cuts everywhere, whatever the operations before it left, and does not go out of date with them. Where more than half the tool's diameter of stock stands in its way, `cam_generate` says so with a finding of the kind `stock` before the other findings ("Slope Finishing 1: not roughed before it: more than 3 mm of stock stands over the tool, the most at X12 Y5 (9.4 mm). It is cut all the same."; behind a roughing "the roughing before it leaves more than 3 mm of stock over the tool, ..."), with the place, `at`, and `cam_post` with the same words in its `warnings`. In a pattern only the operations before it in that pattern count, as no other cuts at the copies ("not roughed before it in the pattern Plates: ..."). It changes no toolpath and holds no program. Not on a lathe.

Without a boundary it covers the bodies all over, to the tool's radius round them. `direction` is climb or conventional along the walls, `depths.bottom` the lowest the tool goes. The tool: a ball or bull nose end mill; a flat end mill only with both `stepover` and `step_down` set. `cam_operation_auto` gives `slope`, `cusp`, `stepover`, `step_down` and `overlap` as they come out.

```json
{"cmd": "cam_operation_add", "setup": 1, "operation": {"kind": {"type": "slope_finish", "cusp": 0.03}, "tool": 3}}
```

Refused in words: a split angle outside 5 to 85 degrees, a cusp height not more than 0 or not less than the radius of the tool's corner, a flat end mill without both spacings, a stepover wider than the tool, nothing to cut, and more passes than there is room for: a stepover too small for the area, or a step down of which more than 20,000 go into the depth.
