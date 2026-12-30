# Tapped holes in an unfolded sheet

Unfold and Refold rebuild a sheet body from its sheet: the walls of a hole cut into the sheet are then named by the sheet's curves the hole made (`F4:sheet_side0(F7:sheet_curve(0))`), not as the hole named them (`F7:hole0.wall`). Where none of a tapped hole's own walls is on a body the hole cut, the `threads` query lists its thread on each internal cylindrical wall of that body along a sheet curve of the hole, measured on the body at the marker: where the flange lies flat after an Unfold, on the folded hole again after a Refold, never in a place the body no longer has.

- **From where the hole started.** The thread starts at the end of the wall nearer the face the hole was placed on (`face` and `face_offsets` placements: a panel's `sheet_front` or `sheet_back` keeps its name through Unfold and Refold); for other placements, at the front or back of the wall's panel that the hole's start lay on as the hole left the body. A part along the wall is measured from there, as on the hole's own wall.
- **After a join.** Where a Combine joins the sheet into another body, the thread is listed on that body, on the wall it has there, from the side the hole started on.
- **On a copy.** A mirrored or patterned copy of the sheet has the thread on its own hole, from the side the hole started on, also once a sheet feature builds the copy again and where it was made of a sheet built again.
- **What is not listed.** A modelled thread, a tapering one or one with a recess: the sheet does not keep their faces.
