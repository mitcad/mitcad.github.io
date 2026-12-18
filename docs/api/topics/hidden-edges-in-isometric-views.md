# Hidden edges in isometric views

An isometric drawing view draws its hidden edges with the hidden pen (`hidden`, dashed) when its style's `hidden_lines` is on, as the other views do; until now an isometric view drew none whatever its style. A view is isometric when its eye is one of the four isometric views' however it is turned on the sheet, or when it is projected from a corner of its parent (`side` `above_right` and the others); a detail of one is too. A section view, and a detail of one, still draws no hidden edges: its `no_hidden_lines` stays `"section"`. The `"isometric"` value of `no_hidden_lines` is gone: an isometric view's is null, its style decides.

An isometric view's Hidden Edges is its own, never its parent's, and it starts off:

- A view's `style` is its own or its parent's; for an isometric view, `hidden_lines` comes only from its own style (a detail's chain down to the view it enlarges), so a corner view projected from a front view with Hidden Edges on starts without them.
- `add_drawing_view` and `edit_drawing_view` with a `style` whose `hidden_lines` is true on an isometric view mark the view (`isometric_hidden_lines: true` in the design file, written only then); only a marked isometric view draws hidden edges. The `drawing` query's `style` of an unmarked isometric view has `hidden_lines` off.
- A drawing laid out by `add_drawing` with a `layout` (and `export_drawing` without a kept drawing) gives its isometric view no hidden edges, whatever the layout's `hidden_lines`.
- A design file written before has no mark: an isometric view saved with `hidden_lines` on in its style (which drew nothing) is read with it off, and is saved so again, so that every existing sheet and its exports look as they did. Turning it on in the view's panel or menu marks it.

A view of an explode view projects each part at its explode place, so its hidden edges are drawn there; the trail lines are drawn after the projection with their own phantom pen. The sheet, File › Print and the PDF, SVG, DXF and DWG exports draw the same lines.
