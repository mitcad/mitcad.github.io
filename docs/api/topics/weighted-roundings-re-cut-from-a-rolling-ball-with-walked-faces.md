# Weighted roundings re-cut from a rolling ball with walked faces

The second pass of a weighted fillet (the rolling ball fillet of the same edges re-cut with the conics, `reweight_blends`) reads each blend's walk from the B-spline surface the kernel walked. The rolling ball built for the re-cut now keeps its walked faces (`t_walked_kept`); every other fillet's result is converted as before.
