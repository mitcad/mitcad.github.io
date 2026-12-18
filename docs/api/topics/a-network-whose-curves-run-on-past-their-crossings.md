# A network whose curves run on past their crossings

A `boundary_surface` network with crossing curves (`u` and `v`) no longer needs its curves to end on the outer curves of the other way. Before the surface is fitted, every curve one way is met with every crossing curve (within 1e-3 mm; the curves' extrema, their nearest points, their ends on the other curve and their ends together) and each open curve is cut back to its first and last crossing, an end kept where the crossing lies within 1e-3 mm of it; a closed curve stays whole. The face then runs between the outer crossings, through every curve; the parts of the curves beyond them are left out. Curves of one sketch or of several are the same.

The failures say in words which kind of problem it is:

- `boundary surface: a curve one way does not meet a crossing curve (every curve one way must cross every curve the other way)` (`curves one way do not meet crossing curves` for several pairs): both curves of each pair are painted (points along them and the two nearest points). The detail names each pair by number, 1 the first listed, with the kernel's names of its curves, its gap and its nearest points: `curve one way 2 (c5) and crossing curve 2 (c7) do not meet: 0.5 mm apart at their nearest, (20, 10, 5.5) and (20, 10, 5)`.
- `boundary surface: the curves cross, but no surface runs through them`: every curve meets every other, and the fit fails all the same. The crossings are painted; the detail gives the fit's report (`the surface fit stopped (reparametrization failed at reparametrization, contacts up to 0.0001 mm apart)`), a curve whose crossings are one point, and the pairs that cross more than once.

The model adds after the detail which sketch's curves the numbers are: `(curves one way: 1 Sketch1 c1, 2 Sketch1 c2, 3 Sketch1 c3; crossing curves: 1 Sketch2 c1, 2 Sketch3 c1)` (a chain of edges as `edges … of F2.b0`, `free edges of F2.b0`). The message itself names nothing.
