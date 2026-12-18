# A Combine that leaves the solid geometry unchanged

A `combine` that succeeds but leaves the solid geometry as it was says so with a remark (information; see [Notices](../topics/notices.md)): in a preview's `remarks` and its `info` notices, and in the result of the `add_feature` or `edit_feature` that adds or edits it (`remarks`, and an `info` notice with the combine's uid as its `target`). It is no warning: the feature's `status` stays `ok`, its `level` null, and neither `recompute` nor the timeline repeats it. The result and `keep_tools` work as before.

| Operation | When | Remark |
|---|---|---|
| `join` | every body holds solids and the union holds as many as they do together (no two fused; the union fuses bodies within the document's join tolerance too), and, where the kernel measures, its volume is theirs together within the tolerance below | "The bodies do not touch, so the join changes no geometry: they stay separate bodies." (each a body of its own); with `one_body` (an import's join): "…: the separate solids are now in one body." |
| `cut` | the kernel's cut left the target untouched (no piece changed its volume: tools beside the target, or touching its face only) | "The tools remove no material, so the target body is unchanged." With `keep_tools` false: "…; the tool bodies are removed as Keep Tools is off." |
| `intersect` | the common volume has the target's box and solid count and its volume within the tolerance (a target lying wholly inside the tools) | "The target body lies wholly inside the tools, so it is unchanged." With `keep_tools` false, the same ending as a cut's |

- An overlapping join, a join that fuses some of its bodies and not others, and a cut or an intersection that changes the target say nothing. An intersection the tools miss fails as before ("the target and the tool bodies do not intersect").
- An equal volume alone is no proof of an unchanged join (a tool inside the target unites to the target's volume, but to one solid): the solids' count decides, and a kernel that cannot count solids says nothing.
- The tolerance: a volume difference under 1e-6 mm (or the document's join tolerance where larger, `join_tolerance`) times the surface area counts as none.
- A cut's and an intersection's remark has the target's box as its place (`{"kind": "box"}`), painted while the pointer is over the message.
- The application shows the remarks of an `add_feature` or `edit_feature` result in the message area as information when the command applies (from a command panel again when it closes, in place of "Done."), and logs `Feature remark: …`. This holds for every feature's remarks (a Fillet's short tangent chain, a Cell Grid's summary).
