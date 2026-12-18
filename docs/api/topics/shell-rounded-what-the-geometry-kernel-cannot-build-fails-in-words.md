# Shell, Rounded: what the geometry kernel cannot build fails in words

Take a cylinder whose top edge is rounded, with a shallow notch across the rounded edge (1.5 to 3 mm into the side), its top removed, and give it a Rounded shell 2 mm thick.

- inside, with the notch's back wall at 18.5, 17.6 or 17.0 mm from the axis;
- outside, with the back wall at 18.5.

The Shell then fell back to the cavity, or failed with a general message. A pocket of that kind in a plain cylinder had its closed inward Rounded offset built as a valid solid without the pocket, a wall too thin there.

- the notch's sides or bottom are narrower than the wall next to an edge the wall rounds, so their offsets vanish there, which the Rounded join cannot drop;
- or the inside of the wall crosses a removed face that the body meets only smoothly, which only Sharp joins end the wall at.

Where the cavity cannot be built either, the Shell fails with those causes in words:

- "with Rounded joins the geometry kernel cannot build the wall where a face narrower than the wall meets an edge the wall rounds";
- "with Rounded joins the geometry kernel cannot end the wall at a removed face that the body meets only smoothly when the inside of the wall crosses that face".

Sharp shells, and Rounded shells without such faces, are unchanged.
