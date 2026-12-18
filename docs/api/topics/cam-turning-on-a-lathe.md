# CAM: turning on a lathe

A setup whose machine is a **lathe** turns its bodies about the spindle axis. The commands and queries of milling carry it ([CAM: setups, operations and machines](../topics/cam-setups-operations-and-machines.md), [CAM: posts, machines and tool libraries](../topics/cam-posts-machines-and-tool-libraries.md)); this section gives what a lathe adds to them. The design is docs/cam.md, "Turning". A lathe with a C axis and live tools also mills and drills ([CAM: live tools on a lathe's C axis](../topics/cam-live-tools-on-a-lathes-c-axis.md)), with a Y axis and a B head on planes ([CAM: the Y axis and the B head on a lathe](../topics/cam-the-y-axis-and-the-b-head-on-a-lathe.md)), and with a sub-spindle on the part's back ([CAM: the sub-spindle](../topics/cam-the-sub-spindle.md)).

| Query | Fields | Result |
|---|---|---|
| `cam_points_path` | `setup` (a lathe setup), `points` (a points profile's rows, as `lathe.profiles` keeps them) | `{work, toolpath: {moves}}`: the contour the rows make, as Points Profile draws it while its panel is open: a rapid to the first point, then lines and arcs along the rows with their corners, in work coordinates; `work` the setup's frame as `cam_setups` gives it (its `error` while the frame cannot be made; the rows are still checked). `{error}` in words with the row's refusal when the rows cannot be made ("The first point needs both X and Z.", [Points profile rows](../topics/cam-points-profiles-for-turning.md#points-profile-rows)). The design is unchanged. Refused for a setup not on a lathe |

The tool, holder, table and fixture queries that Simulate and the tool editor use, for lathes and mills alike, are in [CAM: tool shapes, holders, machine tables and fixtures](../topics/cam-tool-shapes-holders-machine-tables-and-fixtures.md).

Refused in words, among others: "The setup's machine is a lathe: give it turning operations.", "Turning operations need a lathe as the setup's machine.", "The lathe Lathe takes lathe tools only.", "The stock has no hole for the boring bar: drill it first or give the stock a bore.", "The part has no groove there.", "Threading needs a threading tool."

## Lathe machines

A lathe is a machine (`cam_machine_put`) with `"lathe": {"turret_stations", "chuck_diameter", "chuck_length", "axes", "change_g30", "mill_turn", "sub_spindle", "turret_body", "station_bodies"}` and a turning dialect as its `controller`: `fanuc_turning`, `linuxcnc_turning`, `linuxcnc_turning_t_station_offset` or `linuxcnc_turning_t_offset_station` ([CAM: lathe posts](../topics/cam-lathe-posts.md)). `turret_stations` is 12 when left out; `chuck_diameter` and `chuck_length` (how far the jaws reach out along Z from the face they grip at) are checked as a zone where the setup's `placement` puts them. `cam_dialects` lists the turning dialects with `"lathe": true`. A milling dialect on a lathe is refused, as a turning dialect on a mill is, in words that name the kind the dialect writes for ("The machine Router is a milling machine; LinuxCNC (turning) writes for lathes.").

- `travel` and `zones` are in the lathe's axes: X the controlled point's distance from the spindle axis (a radius), Z along the spindle. Y is unused, except on a lathe with a Y axis, where the travel's Y minimum and maximum are the Y axis's and the zones are checked in Y too ([CAM: the turret's body and the zones in the lathe check](../topics/cam-the-turrets-body-and-the-zones-in-the-lathe-check.md)).
- `axes`: `c` and `live_tools` (live tools on a C axis), `y` (the turret moves in Y), `b` (a milling head that tilts about Y) and `sub_spindle`; `y` and `b` need `c` and `live_tools` ("A Y axis or a B head mills with live tools on a C axis.").
- `change_g30`: the tool change position by the controller's own G30 ([A lathe's tool change position by G30](../topics/cam-lathe-posts.md#a-lathes-tool-change-position-by-g30)).
- `mill_turn`: the live spindle's speeds and the builder's codes ([CAM: live tools on a lathe's C axis](../topics/cam-live-tools-on-a-lathes-c-axis.md), [CAM: the Y axis and the B head on a lathe](../topics/cam-the-y-axis-and-the-b-head-on-a-lathe.md), [CAM: the sub-spindle](../topics/cam-the-sub-spindle.md)).
- `sub_spindle`: the sub-spindle's speeds, travel, chuck, housing, profile, park position and zones ([CAM: the sub-spindle](../topics/cam-the-sub-spindle.md)).
- `turret_body` and `station_bodies`: the turret's body round the tool ([CAM: the turret's body and the zones in the lathe check](../topics/cam-the-turrets-body-and-the-zones-in-the-lathe-check.md)).

## Lathe tools

Lathe tools (`cam_tool_put`) go on a lathe only, milling tools on a mill only (a lathe with live tools also takes milling tools as its live tools, [CAM: live tools on a lathe's C axis](../topics/cam-live-tools-on-a-lathes-c-axis.md)). Their `shape`:

| Shape (`kind`) | Fields |
|---|---|
| `turning` | `nose_radius` |
| `boring` | `nose_radius` |
| `grooving` | `width`, `nose_radius`, `inside` |
| `parting` | `width` |
| `threading` | `angle` (60 when left out; more than 0 and less than 120: "Tool 3's thread angle must be between 0 and 120 degrees."), `inside`, `tip_radius` (a partial-profile insert's tip radius, zero or more: "Tool 3's tip radius must be zero or more."; a standard thread is cut deeper or shallower to suit it; left out: a full-profile insert, ground to the thread's own root) |

- `number`: the turret station, 1 to 99, written `T0101` with the same offset unless the tool has an `offset` of its own ([CAM: a lathe tool's own offset number](../topics/cam-a-lathe-tools-own-offset-number.md)).
- `diameter`: the holder's size; a boring bar's diameter, which must fit the stock's bore.
- `flute_length`: the deepest the insert cuts (4 mm, a grooving insert's 5 mm, a parting blade's 25 mm when left out).
- `length`: the overhang.
- A turning tool or boring bar may keep its insert and holder ([CAM: a turning tool's insert and holder](../topics/cam-a-turning-tools-insert-and-holder.md)).

## Lathe setups

- **The work frame:** the work Z is the spindle axis, pointing away from the chuck: `wcs.z` an axis or a cylindrical face (the design's Z through the middle of the bodies when left out). `lathe.reverse_z` turns it the other way ([CAM: Reverse Z on a lathe setup](../topics/cam-reverse-z-on-a-lathe-setup.md)).
- **The work zero** is on the axis, at the part's front (a stock point, or `part_front`), the stock's front (`stock_front`: the part's front and the stock in front of it), the part's back (`part_back`), or the Z of `wcs.origin`'s point (a point, or a flat face or plane across the axis: "The face picked as the work zero must be flat across the spindle axis." otherwise). That place has the Z of `lathe.origin_z` (0 when left out: the work zero there; Z grows away from the chuck, so 5 puts the work zero 5 mm behind it and -50 puts it 50 mm in front of it). The profile, the stock (a bar or a stock body), the spun target, the toolpaths, the program and the checks are all in these work coordinates.
- **The stock:** `stock` `around_bodies` is a bar: `side` on the radius, `top` in front of the face, `bottom` behind the back; or a stock `body`, which keeps its own size.
- **`lathe`** (cleared by null; `changes.lathe` of `cam_setup_edit` replaces the lathe values as a whole):
  - `stock_bore`: a diameter, a tube or a drilled hole;
  - `stock_diameter` and `stock_length` (with `around_bodies` only): a bar of that size, the diameter in place of `side`, the length from the stock's face, `top` in front of the part's face, towards the chuck in place of `bottom`; each the margin when left out. A bar thinner than the part, or shorter than the part and `top`, is refused in words;
  - `change_diameter`, `change_z`: the tool change position (50 mm clear of the stock when left out);
  - `origin_z`: the Z of the work zero's place (above);
  - `program_number` (O1000);
  - `chuck_gap`: how far the jaws are behind the stock's back, for the lathe check;
  - `spun_target` (true: the turned profile is the bodies spun about the axis, [The spun target](../topics/cam-turning-limits-and-the-spun-target.md#the-spun-target));
  - `reverse_z` (true: [CAM: Reverse Z on a lathe setup](../topics/cam-reverse-z-on-a-lathe-setup.md));
  - `profiles`: points profiles ([CAM: points profiles for turning](../topics/cam-points-profiles-for-turning.md));
  - `manual_code`: blocks of G-code of the user's own ([CAM: manual G-code](../topics/cam-manual-g-code.md));
  - `hand_over`: the hand-over to the sub-spindle ([Handing the part over to the sub-spindle](../topics/cam-the-sub-spindle.md#handing-the-part-over-to-the-sub-spindle)).
- A setup without bodies turns its bar alone ([A lathe setup without bodies](../topics/cam-points-profiles-for-turning.md#a-lathe-setup-without-bodies)).
- **`cam_setups`** gives a lathe setup `"turning": true` and its `work` with `turning` `{part, stock_back, change}`: the turned profile (outside and bore as chains `{x, z, bulge}`, x a radius) and the stock.

## Turning operations

Turning operations go on a lathe setup only; milling kinds are refused there (but live tools' operations, [CAM: live tools on a lathe's C axis](../topics/cam-live-tools-on-a-lathes-c-axis.md)), turning kinds on a mill. Each takes the usual `tool`, `heights` (`clearance` from the stock, 2 mm; `retract`, 0.5 mm), `stock_to_leave` (radius), `spindle` (direction), `coolant` (flood only on Fanuc) and `turning` `{surface_speed (m/min), max_rpm (the machine's when left out), constant_rpm (use `cutting.spindle_rpm`), feed_per_rev, depth_of_cut, peck, stock_to_leave_z, limit_from, limit_to, limit_x, profile}`: the limits along Z of `turn_rough` and `turn_finish` and `limit_x` (also on `turn_face`) in [CAM: turning limits and the spun target](../topics/cam-turning-limits-and-the-spun-target.md), `profile` in [Operations that follow a points profile](../topics/cam-points-profiles-for-turning.md#operations-that-follow-a-points-profile).

| Kind (`kind`) | Fields | What it does |
|---|---|---|
| `{"type": "turn_face"}` | `depth_of_cut` (Z per pass), feed 0.2 mm/rev; `limit_x` | The front from the stock's face to the part's, from outside the stock to the centre (or into the stock's bore, or to `limit_x` and out along the face) |
| `{"type": "turn_rough", "side": "outside" \| "inside", "plunge"}` | `depth_of_cut` (2 mm or the insert's), `stock_to_leave` 0.2 (`stock_to_leave_z` half of it), feed 0.25; `plunge` `"none"` when left out | Passes along Z, backing off at 45 degrees, then once along the contour; grooves are bridged (left to grooving), a wall leaning back taken as a shoulder; the cycle G71. `plunge` (`"none"`, `"tool"`, `"free"`): into undercuts pocket by pocket, written as moves ([Turn Roughing into undercuts](../topics/cam-turning-into-undercuts.md#turn-roughing-into-undercuts)) |
| `{"type": "turn_finish", "side", "plunge"}` | feed 0.1; `plunge` `"none"` when left out | Once along the contour; G70 over the blocks of an earlier roughing of the same contour. `plunge` (`"none"`, `"tool"`, `"free"`): into undercuts ([Turn Finishing into undercuts](../topics/cam-turning-into-undercuts.md#turn-finishing-into-undercuts)), deeper than the insert cuts after a roughing that leaves less ([Turn Roughing into undercuts](../topics/cam-turning-into-undercuts.md#turn-roughing-into-undercuts)) |
| `{"type": "turn_groove", "side", "z_from", "z_to"}` | the groove's Z, or the groove's bottom face as the input; `peck`, feed 0.05 | Plunges as wide as the insert between the Z, down to the profile there |
| `{"type": "turn_part_off", "z"}` | `z` the part's back when left out; `peck`, feed 0.05 | The blade's side towards the face cuts at the back, down to the axis |
| `{"type": "turn_thread", "side", "pitch", "diameter", "diameter_end", "z_start", "z_end", "depth", "tip_radius"}`, `thread` | the diameter (major outside, minor inside) and the Z, or the threaded face as the input; `depth` 0.6134 of the pitch outside, 0.5413 inside, for a partial-profile insert corrected for its tip (`tip_radius`, the operation's Insert Tip Radius, else the tool's); `depth_of_cut` the first pass (a third of the depth) | Passes at a constant spindle speed, each the square root of its number deeper, then a finishing pass; the cycle G76. `diameter_end` (X2 at `z_end`; `diameter` is X1 at `z_start`): a tapered thread when X2 is not X1, every pass along the cone, written as moves (no G76). `thread` `{"standard", "designation"}`: a standard thread's form sets the depth left out, and a taper pipe thread's 1:16 an X2 left out ([Turn Threading from the thread table and the picked face](../topics/turn-threading-from-the-thread-table-and-the-picked-face.md)) |

- **Spindle:** a constant surface speed (G96) under the limit `max_rpm` (G50), 200 m/min (150 in a bore, 100 grooving and threading, 80 parting) when left out; threading, and any operation with `constant_rpm`, at a constant speed (G97): `cutting.spindle_rpm`, or the surface speed at the thread's diameter.

## Lathe toolpaths, programs and simulation

- **`cam_generate`, `cam_toolpaths`:** as for milling, with `"turning": true`. A toolpath's `toolpath.moves` lie in the section's plane in work coordinates (`[x, 0, z]`, x a radius, arcs as short lines, feeds per revolution) for the view; `turn_path` holds the moves as computed (`[x, z]`, arcs about `center` with `cw`, threading moves with their `lead`, and the `cycle` a post may write).
- **The lathe check** (`findings`, when the setup has its `placement`: its Z is the work zero's machine Z) finds the station not on the turret, a spindle speed or limit beyond the spindle, a feed (per revolution times the speed) beyond `max_feed`, the travel, the zones and the chuck. Live tools, the sub-spindle and the turret's body add their own findings (their sections).
- **`cam_post`:** the program in the lathe's dialect ([CAM: lathe posts](../topics/cam-lathe-posts.md)), read back by the program check before it is given, with its `cycles` (`[["G71", line], ...]`). A program the check refuses is refused in words ("The written program does not read back as meant: ...").
- **`cam_simulate`:** `{"turning": true, work, stock {z, inner, outer}, left, left_at, gouges, rapid_cuts}`: the stock's section cut by the program (radii per Z, `resolution` apart, 0.05 mm), the most material left over the part, where tools cut into it and rapids that cut. A turning tool's or boring bar's trailing edge rises at its back angle behind the nose, so a wall steeper than the tool can follow shows as a gouge; a tool without a back angle keeps the flat edge behind the nose. `live`, `solid`, `sub_spindle`, `sub_spindle_hits`, `turret_hits`, `zones` and `turret` are in the sections of live tools, the sub-spindle and the turret.
