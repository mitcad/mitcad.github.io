# A hollow loft through two rings

A `loft` whose two `sections` are sketch profiles of one hole each (a ring: two concentric circles, a square round a smaller square) is hollow: the outside lofts through the outer outlines and the opening through the holes, as a loft of those outlines alone would (smooth or `ruled`, `tangent_edges` merged or kept), and the opening is cut out of the outside, so the body is open at both ends. The outlines may lie at different gaps at the two ends. Faces: `side(<segment>)` of the outer outlines' segments and of the holes' (the opening's walls), the caps `start(<region>)` and `end(<region>)` the rings between each section's outlines. Editing either outline in its sketch lofts its wall again. The operations are those of any loft; the panel's Loft takes the ring regions as they are picked.

A hollow loft takes free ends only, no rails, no center line, not `closed`, not `surface`. Refused, each as unsupported with the section's number where it is one section's:

- a ring paired with a filled profile, either way round: `section 2: unsupported: the section has no hole, and a hollow loft needs one in every section`;
- a ring paired with a face or a point: `section 2: unsupported: the section is not a sketch profile, and a hollow loft needs a profile with one hole in every section`;
- a profile of two or more holes: `unsupported: a loft section with more than one hole`;
- three or more sections, a surface, a closed loft, a center line or rails, end conditions: `unsupported: a hollow loft through more than two sections`, `... a surface loft through sections with holes`, `... a hollow loft that is closed, along a center line or through rails`, `... end conditions of a hollow loft`.

Where the opening's wall would run through the outer wall between the sections (the cut takes away less than the opening holds, by more than 1e-5 of the outside's volume) the loft fails: `the loft's opening runs through its outer wall between the sections`. Single-loop profiles and faces of bodies loft as before.
