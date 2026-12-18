# A rounding with an edge far off its faces refused

A fillet or chamfer whose result has an edge with a tolerance larger than the whole input body (its box's diagonal) and than ten times the input's largest tolerance fails in words instead of being built: "at this size the geometry kernel builds the rounding malformed: where the pieces of a corner meet, their edge lies far off their faces. Try a smaller radius" (for a chamfer, the bevel and a smaller distance), the faces beside the edge painted; the detail gives the tolerance, the body's size and the faces' names. No smaller retry and no rings stand in for it, and the refusal ends the operation at once ([below](../topics/a-refused-rounding-ends-the-operation-at-once.md)). At 0.2 mm the same corner is built right.

Code: `refuse_runaway_edges`, called from `name_result`.
