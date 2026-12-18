# Tangent chains

`{"query": "tangent_chains", "body": "F2.b0"}` gives the tangent chains of a body at the timeline marker: what a pick takes with Tangent Chain on, so that the application's hover can show it before the click.

| Fields | Result |
|---|---|
| `body` | `kind` `edges`, `chains`: the groups of two or more edges (names) that a fillet or chamfer with a tangent chain rounds together when one of them is selected |
| `body`, `faces: true` |  |
| `body`, `edge` (or `face`) | `chain`: the chain that holds the edge (face), or the edge (face) alone; `count`: its length. An edge or face the body lacks is an error; a missing edge's error lists existing edges that share a face with it (Suggestions for an edge that is not found) |

- Every edge and face is in at most one chain; one in none stands alone.
- An edge chain is the dressups' own (`fillet`, `chamfer`): an edge continues into every edge that meets it end to end in the same direction (within 0.01 rad) and lies between faces at an angle, and on from those, until the chain closes or stops. It stops where the edges turn, as the fillet's contour does, and where a concave edge meets a convex one. A rounding with a variable radius, an asymmetric one or one of curvature continuous (G2) cross-sections follows the geometry kernel's own chain instead, which can be shorter (it also stops at a vertex where a third sharp edge meets). An edge between tangent faces (no dressup rounds it) is in no chain.
- A face chain is the faces connected through smooth edges (the faces meet at less than 0.001 rad along the whole edge), as the face tools grow their selections.
- The chains are worked out for the whole body at once, so a client asks once per body and looks each hovered item up; the application does so per command run (app/COMMANDS.md, `withHoverChain`).
