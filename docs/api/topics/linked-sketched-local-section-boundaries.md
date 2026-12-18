# Linked sketched local-section boundaries

A sketched boundary picked with `sketch_at` is linked to the lines and arcs drawn in the view that it runs along: the local section keeps their ids as `sketch` (in the loop's order, the line clicked on first, run the way it is drawn) beside its `sides`, in the `drawing` query and in files.

- **Edits follow:** every drawing change (`set_drawing`) makes a linked boundary's `sides` again of its lines and arcs when one of them changed (`edit_drawing_annotation` `points`, a move, a turn of the view): the loop of those lines and arcs only, from the first, their ends joining within 0.5 mm of paper as when picked. Lines drawn since do not change it, even where they branch from it. While the lines and arcs do not close it (a corner moved by editing one line after the other) the local section keeps the sides it had, and follows again once they close. A change of anything else (a view's scale) leaves it as it is.
- **Delete refused:** deleting a line or arc a local section runs along is refused while the local section is there ("a line or arc drawn in the view bounds a local section: remove the local section first").
- **Given again:** `add_local_section` and each entry of `local_sections` take `sketch: [id, …]`, the ids of lines and arcs drawn in the view (as the query lists a linked one's `sketch`), in place of `sketch_at`: the closed loop of those, from the first, linked. So `local_sections` can give an existing sketched boundary again (with another depth, beside the others). Refused in words: an id that is no line or arc drawn in the view, one given twice, lines and arcs that do not close a boundary, branch or close before the last one, `sketch` with `sketch_at`, corners or another `shape`.
- Files saved before keep their sketched boundaries without `sketch`: copies, which edits of the lines do not move, as before.

## Draft: a time for taking features away

Past the time that way counts as one whose feature cannot be taken away, and the draft refuses in words ("… a feature standing at their edge cannot be taken away to draft the body without it: the faces around it cannot be grown to close the body where it stood in reasonable time"); a cancel request still cancels. `MITCAD_DRAFT_TRACE` prints `taking the N faces of the features away ran out of time (20 s)`.

## Draft: the design's rounding at a notch shorter than the radius

The kernel's step that drops a rounding whose edges lie under another rounding's ball (`JoinOverNarrowFaces`, "stripes under another's ball", `edgesUnderBlend`) took the shorter wall's top edge for such an edge: all its points lay within the slanted end sections of the rim's rounding, about one point of its contact on the top. Its rounding was dropped, its corners were made as single ends, and the result was invalid from radius 0.6 on. Before the draft the edge is as short but the rim's rounding ends on it exactly at its vertex, which the check left out, so the same rounding built; on a planar drafted side the rim is square to the walls. Not the drafted surface, the seam or the draft angle (0.3 and 1 degree fail alike).

The edge across the band keeps its own rounding, and the design's 1.6 builds (valid, as do 0.6 to 1.5). Rounding the rim alone with a radius larger than the notch's walls are long still fails, drafted or not (the rim's rounding's end cut by a wall that does not cover it); the design does not round it so.
