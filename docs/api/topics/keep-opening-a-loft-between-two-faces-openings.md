# Keep Opening: a loft between two faces' openings

```json
{"type": "loft", "operation": "new_body", "tangent_edges": "merge", "keep_opening": true,
 "end_condition": {"type": "tangent", "weight": 1},
 "sections": [{"type": "face", "body": "F2.b0", "face": "F4:split"},
              {"type": "face", "body": "F4.b0", "face": "F4:split"}]}
```

`keep_opening` (left out: false) makes a solid loft between two faces of one opening each hollow, as two sketch rings are ([Hollow lofts and holes left out](../topics/feature-definitions.md#hollow-lofts-and-holes-left-out)): the faces' outer boundaries are lofted into the outside, their openings into a passage through it, and the passage is cut out of the outside. Without it a face lofts its outer boundary, solid across its opening ([Loft sections](../topics/feature-definitions.md#loft-sections)), as lofts saved before it do. A tube split in two whose one half is turned about an outer edge of the split, lofted from one split face to the other, so bridges the bend with a passage all the way through.

- **Sections:** exactly two, each a `face` (`section 1: keeping the opening needs a face of a body`; `sections 1, 2 and 3: keeping the opening needs exactly two sections`), each planar with one opening; the kernel names the face that is not (`section 2: keeping the opening needs a planar face`, `section 2: the face has no opening to keep`, `section 2: the face has more than one opening; keeping the opening needs one`), so an earlier edit that fills or splits an opening fails the loft there instead of filling it.
- **Ends:** both free, or `tangent` (to the faces next to the section, no `face` of its own) at the first or the last section; any other combination is refused (`keeping the opening takes free ends or a tangent end at one of them`). A Tangent end continues the outer walls across the outer boundary and the opening's walls across the opening: the loft leaves (or arrives) tangent to both. Each point's takeoff is `weight` times the distance from that point to its corresponding point on the other section (not the mean distance between the sections' corresponding vertices that a face loft's Tangent end takes), and the free end's rule ([Loft end conditions](../topics/feature-definitions.md#loft-end-conditions)) is measured the same way; so two faces turned about an edge they share loft into the faces' shape scaled from that edge at every place along the loft, and the passage stays inside the walls all the way. `ruled` goes with free ends.
- **Not with:** `surface` (`a surface loft has no opening to keep`), `closed`, `rails` or `centerline` (`keeping the opening needs an open loft without rails or a center line`).
- **An edge the faces share:** where both sections run along one edge (the edge a half was turned about), the loft has no side face there: the caps meet along the edge, and nothing reaches out past it. The passage must stay inside the walls between the sections, else the loft fails (`the loft's opening runs through its outer wall between the sections`).
- **Faces:** `side(E{…})` after the first section's edges, the outer boundary's and the opening's (none for a shared edge), and the caps `start(<face>)` and `end(<face>)`, each a ring of the face's outline and opening. The source bodies stay as they are.

The panel's Loft has **Keep Opening** below **Profiles** (app/COMMANDS.md).
