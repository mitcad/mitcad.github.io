# Combine Join without lines across flat faces

Both lie between faces of one solid on one plane, so neither is a real boundary.

It now joins them as a boolean operation does (`join_same_surfaces`): faces on one plane, cylinder, cone, sphere or torus within 1e-6 mm and 1e-9 rad, facing the same way and meeting along an edge, become one face holding all their names, so a pick of any of them still finds it. Only the groups that hold a face the union made or changed are joined; a group whose joined face would not be valid stays apart (the result's shape carries an information saying so, which Combine and Mirror do not show). Real creases, steps and gaps stay; Cut and Intersect, which were already joined this way, the display styles and appearances are unchanged.

On the reported stand the yellow body's bottom is now one face across both lines. Its top still has them: OffsetFace1 moves the outer knuckles' end faces 0.3 mm apart from the middle knuckle and widens the cut round it, but the offset makes no edge between the top face and the moved end face, where before the move they met at one point. It closes the 0.3 mm step with one vertex of 0.225 mm tolerance, and the join leaves the top's faces apart through it.
