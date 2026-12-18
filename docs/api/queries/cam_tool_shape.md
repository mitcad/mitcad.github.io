# `cam_tool_shape`

Gives a CAM tool as it would be kept, with the outlines of a turning tool's insert and holder, or a milling tool's outline and its holder of the holder library.

A query of [CAM: a turning tool's insert and holder](../topics/cam-a-turning-tools-insert-and-holder.md). Asked as `{"query": "cam_tool_shape", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `tool` |  |  |  |  | (as `cam_tool_put`'s) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

The reference has no example of it.

## Result

`{tool, back_angle, insert, holder, nose_radius_from_code, outline: {insert, holder}}`: the tool as `cam_tool_put` would keep it, resolved by the same rules; for a turning tool or boring bar with an insert, its back angle (180 − approach − tip, degrees: the steepest wall falling towards the chuck it can follow down without its trailing edge cutting the wall behind it), the codes as read (`insert`: `{text, shape, shape_name, tip_angle, clearance, edge_length, inscribed_circle, thickness, nose_radius}`, `holder`: `{text, bar, clamping, shape, style, approach_angle, hand, size}`, null without a code), whether the nose radius is the insert code's, and the outline of the insert and of its holder as `[x, z]` polygons from the controlled point: a boring bar below the axis (the bore's side), a left-hand tool towards −Z. For other tools only `tool`, and for a milling tool `profile`: its revolved outline as `[r, h]` points in millimetres from the tip up (tip, neck, shank; null for a router bit), `tool_holder`: its holder of the holder library as `cam_holders` gives it (null without one) and `holder_note`: a shank outside what the holder grips ("BT40-ER16-70 grips shanks of 1 to 10 mm, not 12 mm.") or a holder named in words ("Shrink fit is not in the holder library: the simulation draws the machine's spindle nose above the tool."), null otherwise. Nothing is kept, and the design is unchanged

## Refusals and errors

- Refused, by `cam_tool_put` and `cam_tool_shape` alike: a holder that takes another insert shape ("The holder PCLNR takes C inserts (rhombic 80), not D (rhombic 55)."), a hand that is not the holder code's ("The holder PCLNR 2525 M12 is right hand, not left hand."), a boring bar's code on a turning tool ("S25S-PCLNR 12 is a boring bar's code: a turning tool needs a holder's code, like PCLNR 2525 M12."), a code that cannot be read (its part named: "99 is not a corner radius code (00, 02, 04, 08, 12 and so on)."), angles whose trailing edge turns into the work ("An insert of 80 degrees does not fit a holder of 107.5 degrees: …"), and an insert on another kind of tool ("Only turning tools and boring bars take an insert and a holder.").

## In the reference

Refused, by `cam_tool_put` and `cam_tool_shape` alike: a holder that takes another insert shape ("The holder PCLNR takes C inserts (rhombic 80), not D (rhombic 55)."), a hand that is not the holder code's ("The holder PCLNR 2525 M12 is right hand, not left hand."), a boring bar's code on a turning tool ("S25S-PCLNR 12 is a boring bar's code: a turning tool needs a holder's code, like PCLNR 2525 M12."), a code that cannot be read (its part named: "99 is not a corner radius code (00, 02, 04, 08, 12 and so on)."), angles whose trailing edge turns into the work ("An insert of 80 degrees does not fit a holder of 107.5 degrees: …"), and an insert on another kind of tool ("Only turning tools and boring bars take an insert and a holder.").

CNMG 120408 in a PCLNR 2525 M12 has a back angle of 5° and a nose radius of 0.8 mm; a VBMT 160404 in an SVJBR 52°. The Machines and Tools window's Add Tool… and Edit Tool… show the codes, the typed angles and hand, the back angle and the picture for these two kinds, asking `cam_tool_shape` as the fields change (`askTool`). Undercut toolpaths and checking the holder for collisions are later work.

## Also described in

- [CAM: a turning tool's insert and holder](../topics/cam-a-turning-tools-insert-and-holder.md)
- [CAM: a lathe tool's own offset number](../topics/cam-a-lathe-tools-own-offset-number.md)
