# Vertex tolerances as wide as a face of a tiny rounding or bevel

A rounding's or chamfer's result whose vertex tolerance is more than ten times what the vertex's edges need and at least as wide as a face at the vertex (twice its area over its perimeter, a strip's width) has it cut down to what the edges need, where the result is valid so; otherwise the result stays as the geometry kernel made it. This adds to the repair of tolerances above 1 mm (`commands-2.md`) and reaches only roundings and bevels about as small as the geometry's tolerances: the kernel gives the vertices where a contour stops the tolerance of its usual sizes, 0.0001 mm.

The case: the CAD acid tests' acid-5 (a block 30 x 20 x 10 with rounded vertical and top edges, a bevel of 0.00002 on one bottom edge and a rounding of 0.000025 on the next, both without Tangent Chain, shelled 0.4 inside with the bottom removed).
