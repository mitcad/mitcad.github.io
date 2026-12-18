# Shell, Rounded: faces narrower than the wall beside a rounded join

Take a cylinder whose top edge is rounded, with a shallow notch across the rounded edge (1.5 or 2.4 mm into the side), its top removed, and give it a Rounded shell 2 mm thick. The notch's sides, and where it is shallowest its bottom, are narrower than the wall next to an edge the wall rounds, so their offsets vanish there. The geometry kernel refused such a wall: "with Rounded joins the geometry kernel cannot build the wall where a face narrower than the wall meets an edge the wall rounds".

These now build one valid wall of the exact volume:

- the cylinder shelled inside with the back wall at 18.5 or 17.6 mm from the axis, and outside at 18.5;
- the same notch as a pocket in a plain cylinder, shelled inside or outside, its top open or closed;
- a rounded block with that notch, shelled inside.

A face of that kind vanishing in another way still fails with the message above, for example the sides of a neck thinner than twice the wall, slivers meeting at a corner, a face whose offset partly vanishes and partly turns inside out, or a boss thinner than twice the wall whose walls would collapse. Sharp shells, and Rounded shells without such faces, are unchanged.
