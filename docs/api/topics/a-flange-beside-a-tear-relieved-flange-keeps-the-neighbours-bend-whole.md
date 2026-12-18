# A Flange beside a Tear-relieved flange keeps the neighbour's bend whole

A Flange on the stretch of an edge beside a flange with a Tear bend relief (a Contour Flange on the middle of the same edge) ends 0.00001 mm from the neighbour's bend: the Tear's slit is all that lies between them, and it reaches only its clearance behind the neighbour's bend start. Past it, the panel's material behind the neighbour's bend holds the new bend's end, so the new Flange takes its bend relief there. Beside the end, that relief would cut into the neighbour's bend seam (its first relief width) and the build stopped with an internal error (`sheet port axial map is not an isometry`). Now:

- **A relief beside a whole end** that would reach into the seam of a bend with the same panel is cut inside the flange's span, as a concave corner's relief is (`relieve_ends`): the new bend ends the relief's width before the end, and the neighbour's bend stays whole. Where the reliefs at both ends leave no flange, the Flange is refused in words.
- **A relief at an end set off from the edge's end** that reaches into such a seam (an offset closer to the neighbour's bend than the relief is wide) is refused in words: `the flange's bend relief at its end reaches into the bend beside its edge: a larger offset at that end, or a narrower relief, leaves the bend beside it whole`.
- **A trim that itself crosses a bend's seam** still goes on through that bend, as before.

With a Round or Rectangular relief on the neighbour, its notch lies beside the end and no relief is cut there: unchanged. The Tear's slit and its cut line in the Flat Pattern are unchanged.
