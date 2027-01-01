# CAM: Slot Feedrate

On a Contour and a Pocket, in `cam_operation_add` and `cam_operation_edit`:

- `slot_feedrate` (Slot Feedrate, a length per minute, more than zero: "The Slot Feedrate must be more than 0."): the feed where the whole leading half of the cutter is in material. Above the cutting feed it is the cutting feed. Null or left out: every cut at the cutting feed, the toolpath and its fingerprint as without the field.
- `feed_reduction` (Feed Reduction): `slots_only` (left out) slows only those cuts; `by_engagement` also those between: the cutting feed up to the engagement of the operation's own stepover (`acos(1 - ae / r)`; a Contour, which has none: of 40 % of the diameter), then down to the slot feedrate at 180°, in eight feeds with both ends, rounded down. Not kept without a slot feedrate.

The ordinary cuts and the links at the cutting feed are slowed. Plunges, ramps, helixes, a ramp down the contour and an explicit finish (the last of several finishing passes, or any wall pass with a `finish_feedrate`) keep their feeds. What counts as air is what is outside the setup's stock (a stock body's holes too) and what the operation itself has cut: not what earlier operations cut, nor another picked area of a Pocket. With a live tool on a lathe there is material everywhere the operation has not cut. The path is the same, its lines and arcs split where the feed changes; `cam_toolpaths`, `cam_timeline`, `cam_simulate`, the durations and the program have the feeds.

Refused on the other operations: "Slot Feedrate is for contours and pockets."
