# Offset across a Coincident at a projected end

A Coincident between two curve ends merges them into one point (Points that become one), except where a point may not be merged: a linked projection's end, a pattern's or a block instance's point, one a derived offset computes, or two fixed points.

- The sketch's evaluation adds to `offset_point_aliases` the joins of its active `coincident` constraints between a point and a point that end different curves, merged with the linked projections' joins: every point of a joined group names its lowest id. The points and the projection keep their ids; the link keeps following.
- `sketch.offset` (explicit curves in either order), Chain Selection in the application (`chainOf`, which reads the same map), the offset's solve after a change of the source and `sketch.edit_offset` all use that map, so the drawn line and the projected curve offset as one chain and their copies meet at the corner. One undo removes the offset.
- Ends that only lie at the same place, an inactive `coincident`, the two ends of one curve and a point that ends no curve join nothing: such a selection is still refused as no chain. Three curves joined at one end are a branch and refused as before. Double-click selection uses shared points only, as before.
