# Defeaturing and Draft of a body stored with every face as B-splines

The fields of `draft` and of the removal of faces are as before. A body whose every face and edge a file stores as B-splines (the top and the bottom as planar B-spline patches, an extruded side as a B-spline surface closed but not periodic round the outline) now has a rounding between such faces taken away: the faces beside it are grown and meet again, as on a body of planes. So the draft of such a side with its rounded rim in the tangent chain (the rounding taken away first, the side drafted, and the rim rounded again) is done there too.

The cause was in the kernel's surface/surface intersection: a closed section that starts on the closure of such a side was closed with the start's parameter at the wrong end of the side's range, so the section's tolerance became as large as the body and the section was dropped.
