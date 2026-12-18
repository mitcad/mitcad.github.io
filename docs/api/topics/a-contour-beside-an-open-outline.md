# A Contour beside an open outline

A milling Contour with `side` `outside` or `inside` cuts an open outline (an open chain of edges or sketch curves) beside it, the tool center the tool's radius (plus the stock to leave) off the line.

- **Which side:** `outside` is the side away from the part, `inside` the part's side, whichever way the edges or curves run. The part's side is found beside the middle of the outline's longest piece: just above it, straight down on one side meets the setup's bodies at the outline's height at once (the part), on the other it does not (the opening, the waste, or material only lower down). The outline goes to the engine with the part on its left, so reversing the picked edges gives the same toolpath. When neither side or both meet the part (a sketch line out in the air, an edge between two faces at the same height, a body placed with a scale) the operation is refused: "Which side of an open outline the part is on cannot be told: pick edges of the part, or cut it on the line." Side On the Line is unchanged.
- **Every depth the same way:** beside the line the outline is cut in the operation's Direction (climb: the part on the tool's right) at every depth, the tool going up to the retract height and back to the start through the air between depths. On the line an open outline is still cut back and forth.
- **`tangential_extension`** (mm, a parameter expression, empty or left out: none): the tool runs on that far past both ends of the open outline, straight along its direction at each end, so it starts and ends clear of the part. Negative values are refused ("The tangential extension must be zero or more."); on any other operation than a Contour or a 2D Chamfer: "Only a Contour or a 2D Chamfer runs on past the ends of an open outline." Closed outlines ignore it.
- **Lead In and Out** (`lead`) on an open outline cut beside it: a quarter circle into the start of the (extended) cut and one out of its end, on the side the tool cuts, tangent to the cut, at every depth.
- **Entry:** a ramp or a plunge as usual. A helix entry is refused beside an open outline, as the part's extent there is not known: "A helix entry needs a closed outline: beside an open outline, go down by a ramp or a plunge."
- When the offset leaves nothing of an outline: "The tool does not fit beside an open outline."
- `cam_contour_outlines` gives an open outline's `at` and `toward` too, halfway along it toward the side it is cut on, when its part side can be told (none when it cannot), so that the panel's arrows flip open outlines as well.
- A helix entry set aside under the ramp is not refused (the ramp takes no entry).

Closed outlines, and open outlines cut on the line, give the toolpaths they gave before.
