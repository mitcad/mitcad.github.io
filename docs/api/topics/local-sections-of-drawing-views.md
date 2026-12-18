# Local sections of drawing views

What lies inside the boundary, seen along the view, and less than `depth` behind the front of what the view shows (the nearest point of all its bodies to the eye) goes; the faces where the plane `depth` behind the front cuts the bodies within the boundary are the view's cut faces, hatched as a section's (one pattern per body for the sheet, the bodies a section leaves whole left whole too). Outside the boundary the view stays as it was, its outline and hidden edges as its style says. A view keeps any number of them; their boundaries do not overlap.

`edit_drawing_view` takes:

- `add_local_section: {"boundary": [[x, y], …], "depth": d}`: the boundary's corners as sheet points (at least three, the last not repeated, its sides not crossing, enclosing an area), `depth` model mm above 0. Kept in the view's own coordinates, so it moves, scales and turns with the view (a turn on the sheet turns it), and follows the model.
- `local_sections: [ … ]`: all of them, in the same form (an empty list removes them).
- `local_section_depth: {"index": k, "depth": d}`: the `k`-th one's depth.
- `remove_local_section: k`: the `k`-th one taken out.

Refused in words: a section, detail or cut sheet view ("a local section is cut in a base or projected view"), fewer than three corners, a boundary that crosses itself or encloses no area, a depth not above 0, one overlapping another of the view, an index the view does not have. The undo step is `Edit view <id> of <drawing>`.

The view's details show its local sections (cut by their circles as the rest); the views projected from it, its section views and the views of an export's own sections do not. A depth deeper than the bodies cuts through them: nothing is left inside the boundary and no face is hatched. A body of mesh faces alone is not cut. Shaded views leave out what the cut takes away. Picks, the `drawing_hatch` query, print and every export (PDF, SVG, DXF, DWG) use the same projection, so they agree with the view.

The `drawing` query lists each view's `local_sections` (`boundary` in the view's coordinates, `depth`). In files a view stores them as `local_sections` (left out when it has none).

The panel: app/COMMANDS.md.
