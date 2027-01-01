# Material standing free beside a concave edge

A fillet or chamfer of a concave edge may be wide enough to cover the foot of something that stands free on the face beside the edge: a pin 0.4 from a post whose foot is chamfered by 1.5. The dressup is built as if that material were not there, and the material goes on through it: a pin higher than the dressup stands out of it with its whole outline, one lower than the dressup lies wholly inside. The volume is that of the foot dressed first and the pin joined after it, and the pin's faces keep their names.

Such material is an inner outline of the face beside the edge, nearer the edge than the dressup reaches along that face, not convex all round (that is a hole, "Dressups over holes by a concave edge"). It is taken off the body where its faces end on that face alone, and joined again after the dressup. Where they do not (a stud with a bore that goes on into the plate), the result as built is taken only if all of the material past the face is still in it; otherwise the dressup is refused, in the words for a boss or pin standing in the band of a bevel.

Before (W-549), the geometry kernel dropped the outline together with the part of the face the dressup covers, and the pin with it: a valid solid without the pin, and no error.

Code: `standing_material` and `over_standing`.
