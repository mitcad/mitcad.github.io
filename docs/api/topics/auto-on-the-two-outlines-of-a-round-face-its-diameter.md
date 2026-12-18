# Auto on the two outlines of a round face: its diameter

GitHub mitcad/: a bore or a shaft dimensioned in a side or a section view by its two lines came out as a plain length. `dimension` (the Dimension tool's Auto) with two picks that lie along the two outlines of one round face seen from the side makes that face's `diameter`, picked whole (`{"body", "face"}`), written with Ø, as the Diameter type makes it. A pick lies along an outline when it is:

- a straight edge whole that runs along the face's axis at its radius and lies inside the round surface: a seam, or the edge where a round face split in pieces goes on as another face of the same cylinder (one axis, one radius). An edge where a flat face meets the round one (a slot's sides, a tangent edge) is the flat face's line and is left out;
- a piece of the face's cut line on a section (`on_cut`, both of them were already the face's diameter);
- the face itself, picked whole (either outline).

The view must see the face from the side, and the two lines lie at its radius from its axis as the view sees it, on opposite sides of it, within the import's geometric tolerance (0.01 mm). Anything else stays as before: two lines of different round faces, or of a round face and another face, a `linear` distance; `"type": "linear"` on the outlines keeps the distance between them, without Ø (`format.prefix` gives it one: *Annotations on drawing views*). The placing click's preview (`drawing_snap`'s `type`) says `diameter` as soon as the second pick makes one.
