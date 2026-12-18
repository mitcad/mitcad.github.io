# Fillet and Chamfer of the arc between stacked offset cylinders at every size

A report used two round extrusions of 50 mm diameter. Each is 20 mm high, and the upper one stands on the lower one's top with its centre on the lower one's rim. The concave arc where the upper side meets the lower top was rounded or bevelled. On 0.85.0, most sizes failed with "the fillet is wider than the face beside its edge and would take that face away, but cannot meet the face beyond it":

- roundings below 2 mm and between 2 and 13 mm;
- bevels below 15.3 mm.

At the arc's ends the lower top narrows to a point. There, the rounding or bevel has to run past that point onto the lower extrusion's side.

Each result is one valid closed solid that adds exactly the section swept round the upper axis within the lower cylinder. A rounding larger than the upper side is high, such as 21 mm against 20 mm, meets the upper top face. It builds cut off by that face, with the section's volume capped at the top.

A second body with the same pattern but blunter points failed at 8 mm, for both the rounding and the bevel. Its circles are 40 mm in diameter and 24 mm apart, each 10 mm high.

- With the boxes round the two ends at 1.5 times the size, cutting off the material past the wall gave an invalid face.
- With the larger boxes (2.2 and 3 times the size), the two ends' regions met across the overhang and cut its far part off. The route then gave up because the cleared body had two pieces.

Now, at wall ends, the dressup runs on the one piece that holds every picked edge. The other pieces are put back after the material taken off. The existing checks treat them as part of that material: the dressup must not reach into them, and the result must add exactly what was put back. The booleans these checks measure with now leave their shapes as they are. The dressed body shares faces and edges with the input, and the geometry kernel's default booleans could change those in place. With the second body, that left the input's lower side face without volume.

- the reported body at every size above;
- the second body at roundings of 0.5 to 8 mm and bevels of 1 to 8 mm;
- the 21 mm rounding;
- the 21 mm bevel, which must either build alike or be refused in words with no names or ids.

It cuts the input out of the result and checks that what is left is exactly the volume added, all inside the lower cylinder. It also classifies a grid of points inside the input against the result. It does not cut the result out of the input: when every face of the result lies on or beyond the input's faces and the two share none, that cut is a weak case for the geometry kernel. For the second body's 8 mm results it left more than the whole input, though those results are valid and exact.

The probe `probe_fillet_stacked_cylinders` (same binary, arguments `report` or `picture`) prints each step of each size.
