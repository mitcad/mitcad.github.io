# A rounding that stops where its faces run on nearly tangent

An edge can end at a vertex where its two faces run on past it within a tenth of a radian (5.7 degrees) of tangent, no other face meeting there. With Tangent Chain on (`tangent_chain`, the default) a fillet of constant radius takes the edge beyond with it as long as its faces still meet at more than 0.01 rad (0.6 degrees), and the rounding runs on over the vertex. With Tangent Chain off the rounding ends in a point at the vertex, however narrow the vertex's tolerance, with a constant or a variable radius.

Example: a ball and a cylinder that cross in two curves close to each other at one side, one curve split there on each side of the narrow place. The long way round, rounded with Tangent Chain off, ends in a point at both vertices; with it on, the rounding goes all the way round.
