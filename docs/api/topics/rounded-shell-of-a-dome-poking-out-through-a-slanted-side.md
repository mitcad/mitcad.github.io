# Rounded Shell of a dome poking out through a slanted side

The slanted side's offset is bounded there by two edges, on either side of the dome's foot, and between them by the offset of the side's edge with the dome, a circle. Extended, the circle crosses the removed face's line at both its ends, and the kernel took the first crossing it found for each end: the two ends swapped their corners, and the rounding of the dome's edge, extended next, met a corner at the far end of its own edge. Now the crossing nearest to the corner it replaces is kept.

Where the cause reaches: the kernel's thick solid with removed faces and the arc join, which Shell's Rounded walls use (`thick_wall`, called by `thick_solid`); Thicken and Offset Face remove no faces and do not reach it.
