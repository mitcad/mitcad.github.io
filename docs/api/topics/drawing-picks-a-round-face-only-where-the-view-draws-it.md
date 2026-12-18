# Drawing picks: a round face only where the view draws it

A follow-up of "a plain click takes hidden and tangent lines only where the view draws them". `drawing_pick` (and `add_drawing_annotation`'s picks given as sheet points), for every `type` and `want` but `snap`:

- **A round face seen from the side** (`seen` `axis`) is left out of a plain click when none of its two outlines (its radius either side of its axis; half of four points along each within a tenth of its radius, as the automatic centrelines judge a drawn face) lies on a line the view draws (a visible line, a cut face's outline, a hidden line it shows) while one lies on a hidden or a tangent line of the view's projection with every line. A face on no line of that projection either is taken as before. **`choices`** lists it with `undrawn`: `hidden` where an outline lies on a hidden line the view leaves out (also when a tangent line lies there too), else `tangent`.
- **A straight edge the view draws along a round face's axis** (both its ends on the axis's line, within 0.05 mm of paper): a click on the axis (within half the radius) for `any`, `dimension` or `datum` takes that edge rather than the face, whichever is nearer the eye. `round` and `circle` still take the face.
- **Unchanged**: stored picks resolve as before; `snap` takes any point.

The application: app/COMMANDS.md.
