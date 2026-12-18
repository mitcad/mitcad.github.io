# Drawing picks: hidden and tangent lines only where the view draws them

`drawing_pick` (and `add_drawing_annotation`'s picks given as sheet points), for every `type` and `want` but `snap`, now also leave out of a plain click:

- an edge, its end (`start`, `end`) or its extreme point that lies where the click is nearest it on a hidden line of a view whose style has no `hidden_lines` (or that draws none, an isometric or a section view), or on a tangent line of a view whose style has no `tangent_edges`. Where the view draws the line (hidden lines dashed, tangent edges thin), the click takes it as before.
- What lies on a line the view draws (a visible one, a cut face's outline, a hidden line it shows) is always taken. To tell a hidden or a tangent line from one the view does not draw for another reason (a thread's convention), the view is projected again with every line, once per query and kept in the views' projection cache; an edge on no line of that projection, or on a visible line of it, is taken as before. A drawing drawn only from the cache takes the edge as before.
- **`choices`** lists them, each with `undrawn`: `hidden` or `tangent` (a hidden tangent line: `tangent` where the view has no tangent edges), so that the application names them ("Hidden edge of Plate", "Tangent edge point of Plate").
- **Unchanged**: stored picks resolve as before, so existing dimensions keep their references; `snap` takes any point.
