# Thin nuts and insertion slots to a face

The metric `hole_sizes` entries for M3–M12 have `thin_nut` (ISO 4035's `across_flats` and `height`) and `thin_nut_pocket` (`across_flats` and `depth` with the query's `nut_clearance`). The ISO 4032 `nut` and `nut_pocket` entries are available as before. `kind.source` may record a nut-pocket selection, for example `{"nut":"thin","size":"M3","clearance":"0.3 mm","fit":"normal"}`. `nut` takes `hex` or `thin`; `fit` follows the clearance fits and defaults to `normal`. The pocket still takes its width and depth from its own `kind.across_flats` and `kind.depth`.

For `kind.type: "nut_pocket"`, `kind.slot_end` takes a flat face or an unbounded plane in the same form as a To Object extent, for example `{"type":"face","body":"F3.b0","face":"F3:side(c1)"}`. The insertion slot aims sideways at the exit from the pocket's own position and uses the distance at both the roof and the floor to meet an oblique plane. The exit must lie past the pocket. `slot_end` supplies the direction in place of `angle` and is exclusive with the numeric `slot`.

With `kind.existing: true`, `placement.type: "at"` takes a circular rim in `placement.at.axis`. The pocket's offset is measured from the picked end of the cylindrical bore. The bore supplies the diameter on each evaluation, and the cutter contains only the pocket and its slot.
