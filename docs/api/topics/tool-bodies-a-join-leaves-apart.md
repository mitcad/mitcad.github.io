# Tool bodies a join leaves apart

A `combine` join gives one body per disconnected piece of its union. Where tool bodies end up in pieces of their own, the combine says which: a remark as [above](../topics/feature-definitions.md#combine) (the preview's `remarks` and `info` notices, the result of `add_feature` and `edit_feature`; no warning, nothing on a recompute), one per kind, each with the boxes of the pieces it is about as its places (`{"kind": "box"}`), painted while the pointer is over the message. A tool belongs to the piece holding most of its named faces; a piece that holds no tool (a solid of a target that was several before) is not said. Each piece of tools is asked whether it touches the target's piece (Join's own contact test, which measures only faces near each other; not how far apart they are, which is costly for a target of thousands of faces):

| Kind | When | Remark (one tool; several: "3 tool bodies …, so they stay separate bodies …") |
|---|---|---|
| touching | within 1e-4 mm of the target's piece (or the document's join tolerance where larger) | "A tool body touches the target body only along an edge, a line or at a point, so it stays a separate body: bodies join only where they overlap or share a face. Make it overlap the target body a little to join it." |
| apart | farther | "A tool body does not touch the target body, so it stays a separate body. Move it onto the target body to join it, or leave it out of the tools." |
| not measured | a kernel that does not measure, or pieces past the 32nd | "A tool body stays a separate body: it does not overlap the target body or share a face with it." |

- A join that fused nothing and leaves no tool touching says "The bodies do not touch …" as before; one that fused nothing but leaves tools touching says the touching remark (and the apart one for the others).
- Bodies that are not tools are neither counted nor painted: a body left out of the selection is told from a tool that stayed apart.
- Nothing changes in the result: no gap is bridged and no tolerance grown; the union fuses what it fuses (bodies within the join tolerance that share a face), and each piece is a body as before. A join kept one body (`one_body`, an import's) and a sheet metal join say nothing of it.
- A piece that holds one tool alone is that tool as it was, and the target's piece is the union of the target with the tools that fused only: a tool touching the target along a line where their faces are tangent leaves neither body open there (where the union of them all split the narrow band they share between the two). A piece of several tools stays as the union made it; where the target's union made again comes out in a different number of pieces, the first union's pieces stand. Where no piece of tools touches the target's, the first union split nothing between them: the target's piece is that union's, and the union is made once.

Example: ribs 0.8 thick standing in planes through a funnel's axis, with an edge on its outer wall, touch it along a line (their faces are tangent to the wall there), and a tab extruded into the rim overlaps it. A join of the funnel with three ribs and the tab fuses the tab and leaves the ribs apart, each whole: "3 tool bodies touch the target body only along an edge, a line or at a point, …", the three ribs painted. A rib moved 0.3 mm into the wall fuses.

Code: `tools_left_apart`, `remark_left_apart`, `left_apart_message` and `apart_kept_whole`.
