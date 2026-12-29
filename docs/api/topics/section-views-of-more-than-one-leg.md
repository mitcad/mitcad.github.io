# Section views of more than one leg

A section along an offset or an angled line shows each part of the model by the leg of its line that cuts there: what lies in front of that leg's plane is gone, what lies beyond the section's depth behind it too, and an angled section draws the rest turned about the line's bends into the first leg's plane. The kernel's lines, and all that the drawing works out itself, go by the same rule, so that they lie on one another:

- **Shading**: each triangle is cut to what a leg shows of it, and shaded as it faces the eye where the leg draws it.
- **Picks and dimensions**: an edge, a round face, an outline or a cut line is picked where each leg draws it and measured there, at its true length; what a leg takes away is none, and refused in words (`the edge lies in front of the section's plane`). An edge that runs across a bend is a pick on each leg ([Picks on the legs of an angled section](../topics/picks-on-the-legs-of-an-angled-section.md)).
- **Threads and cosmetic weld beads** are drawn on the leg that shows them.
- Center marks, the model's items, retrieved sketch dimensions, weld symbols, a hole table's holes and the lines given a width or a pattern of their own are found there too.

Where a leg shows a point of the model: on an offset section, between the jogs beside it; on an angled one, between the planes that halve its bends. A body left whole in the section (not sectioned) is drawn, shaded and picked where it lies, unless the legs would take all of it away; so it is on a straight section and on one limited to its line, whose one leg is its plane. Weld beads, weld symbols and the model's annotations on it are drawn with it.
